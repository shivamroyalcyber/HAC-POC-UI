export type FileUploadStatus = 'pending' | 'uploading' | 'done' | 'error';

export interface UploadFile {
  id: string;
  file: File;
  status: FileUploadStatus;
  progress: number;
}

export type UploadSessionStatus =
  | { phase: 'idle' }
  | { phase: 'files-selected'; sessionId: string }
  | { phase: 'uploading' }
  | { phase: 'upload-complete'; sessionId: string }
  | { phase: 'upload-error'; message: string }
  | { phase: 'pipeline-running'; executionId: string; sessionId: string }
  | { phase: 'pipeline-complete'; executionId: string }
  | { phase: 'pipeline-failed'; executionId: string };

export type PipelinePollStatus = 'idle' | 'running' | 'succeeded' | 'failed';

export interface PipelinePollingState {
  status: PipelinePollStatus;
  message: string;
}
