export const POLL_INTERVAL_MS = 15_000;

export const ACCEPTED_FILE_EXTENSIONS = ['.pdf', '.xlsx', '.xls'] as const;

export const ACCEPTED_MIME_TYPES =
  'application/pdf,.xlsx,.xls,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel';

export const MAX_FILE_SIZE_MB = 100;

export const EXECUTION_STATUS = {
  RUNNING: 'RUNNING',
  SUCCEEDED: 'SUCCEEDED',
  FAILED: 'FAILED',
} as const;

export type ExecutionStatus =
  (typeof EXECUTION_STATUS)[keyof typeof EXECUTION_STATUS];
