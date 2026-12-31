const env = process.env.TEST_ENV ?? 'local';

const addresses: Record<string, string> = {
  local: 'http://localhost:3100',
  staging: 'https://staging.example.com',
};

if (!addresses[env]) throw new Error(`Unknown TEST_ENV: ${env}`);

export const baseURL = addresses[env];
export const isLocal = env === 'local';
