import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis/cloudflare';

type LimitType = 'auth' | 'api';

type InMemoryBucket = {
  count: number;
  resetAt: number;
};

const inMemoryStore = new Map<string, InMemoryBucket>();

const getRules = (type: LimitType) => {
  if (type === 'auth') {
    return { limit: 10, windowMs: 60_000 };
  }
  return { limit: 60, windowMs: 60_000 };
};

const getRedisClient = () => {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) {
    return null;
  }

  return new Redis({ url, token });
};

let authLimiter: Ratelimit | null = null;
let apiLimiter: Ratelimit | null = null;

const getRedisLimiter = (type: LimitType) => {
  const redis = getRedisClient();
  if (!redis) {
    return null;
  }

  if (type === 'auth') {
    if (!authLimiter) {
      authLimiter = new Ratelimit({
        redis,
        limiter: Ratelimit.slidingWindow(10, '60 s'),
        analytics: false,
        prefix: 'rl:auth',
      });
    }
    return authLimiter;
  }

  if (!apiLimiter) {
    apiLimiter = new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(60, '60 s'),
      analytics: false,
      prefix: 'rl:api',
    });
  }
  return apiLimiter;
};

const limitInMemory = (key: string, type: LimitType) => {
  const now = Date.now();
  const { limit, windowMs } = getRules(type);
  const existing = inMemoryStore.get(key);

  if (!existing || existing.resetAt <= now) {
    inMemoryStore.set(key, { count: 1, resetAt: now + windowMs });
    return { success: true, retryAfter: 0 };
  }

  if (existing.count >= limit) {
    return {
      success: false,
      retryAfter: Math.ceil((existing.resetAt - now) / 1000),
    };
  }

  existing.count += 1;
  return { success: true, retryAfter: 0 };
};

export const enforceRateLimit = async (key: string, type: LimitType) => {
  const redisLimiter = getRedisLimiter(type);
  if (!redisLimiter) {
    return limitInMemory(key, type);
  }

  const result = await redisLimiter.limit(key);
  return {
    success: result.success,
    retryAfter: result.success ? 0 : Math.max(1, Math.ceil((result.reset - Date.now()) / 1000)),
  };
};
