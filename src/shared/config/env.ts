const getEnvVariable = (key: string): string => {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
};

export const env = {
  apiBaseUrl: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000',

  appName: process.env.NEXT_PUBLIC_APP_NAME || 'Hiring Platform',
  appVersion: process.env.NEXT_PUBLIC_APP_VERSION || '0.1.0',

  isDevelopment: process.env.NODE_ENV === 'development',
  isProduction: process.env.NODE_ENV === 'production',
} as const;

export type Env = typeof env;
