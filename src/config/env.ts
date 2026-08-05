const DEFAULT_API_BASE =
  'https://9n5gr7w7tc.execute-api.us-east-1.amazonaws.com/dev';

const DEFAULT_Q_BUSINESS_URL =
  'https://7li6kpf6.chat.qbusiness.us-east-1.on.aws/';

export const env = {
  apiBase: import.meta.env.VITE_API_BASE ?? DEFAULT_API_BASE,
  qBusinessUrl: import.meta.env.VITE_Q_BUSINESS_URL ?? DEFAULT_Q_BUSINESS_URL,
} as const;
