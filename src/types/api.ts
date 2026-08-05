import type { ExecutionStatus } from '@/config/constants';

export interface UploadRequest {
  filename: string;
  content_type: string;
  session_id: string;
}

export interface UploadResponse {
  upload_url: string;
}

export interface ExecuteRequest {
  session_id: string;
}

export interface ExecuteResponse {
  execution_id?: string;
}

export interface PipelineExecution {
  name?: string;
  execution_id?: string;
  status: ExecutionStatus | string;
}

export interface ExecutionsResponse {
  executions?: PipelineExecution[];
}

export interface ReportDownloadUrl {
  name: string;
  url: string;
}

export interface Report {
  execution_id?: string;
  created_at?: string;
  files_uploaded?: string[];
  download_urls?: ReportDownloadUrl[];
  items_count?: number;
}

export interface ReportsResponse {
  reports?: Report[];
}

export interface OutputFile {
  filename?: string;
  name?: string;
  download_url?: string;
  url?: string;
}

export interface OutputsResponse {
  files?: OutputFile[];
  outputs?: OutputFile[];
}
