export const getBaseUrl = (): string => {
  const url = process.env.HOMEPAGE_URL;
  if (!url) {
    throw new Error('HOMEPAGE_URL environment variable is required');
  }
  return url;
};