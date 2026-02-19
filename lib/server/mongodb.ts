import { Db, MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB || 'hotel_luxe';

declare global {
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

const getClientPromise = () => {
  if (!uri) {
    return null;
  }

  if (!global._mongoClientPromise) {
    const client = new MongoClient(uri);
    global._mongoClientPromise = client.connect();
  }

  return global._mongoClientPromise;
};

export const getDb = async (): Promise<Db | null> => {
  const clientPromise = getClientPromise();
  if (!clientPromise) {
    return null;
  }

  const client = await clientPromise;
  return client.db(dbName);
};
