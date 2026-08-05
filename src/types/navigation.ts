export const APP_TABS = ['upload', 'results', 'chat'] as const;

export type AppTab = (typeof APP_TABS)[number];

export const APP_TAB_LABELS: Record<AppTab, string> = {
  upload: 'Upload Documents',
  results: 'Download Results',
  chat: 'Ask Questions',
};
