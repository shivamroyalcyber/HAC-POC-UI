export type ReportsViewState =
  | { kind: 'loading' }
  | { kind: 'processing' }
  | { kind: 'empty' }
  | { kind: 'error'; message: string }
  | { kind: 'reports'; reports: import('@/types/api').Report[] }
  | { kind: 'outputs'; outputs: import('@/types/api').OutputFile[] };
