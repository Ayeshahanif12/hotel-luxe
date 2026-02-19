export const isValidEmail = (value: string) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
};

export const isStrongEnoughPassword = (value: string) => {
  return value.length >= 6;
};

export const isValidIsoDate = (value: string) => {
  return /^\d{4}-\d{2}-\d{2}$/.test(value);
};

export const sanitizeText = (value: string, maxLength = 200) => {
  return value.trim().slice(0, maxLength);
};

export const isJsonRequest = (contentType: string | null) => {
  return Boolean(contentType && contentType.toLowerCase().includes('application/json'));
};
