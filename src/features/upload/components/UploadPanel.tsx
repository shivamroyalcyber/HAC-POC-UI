import { Info } from 'lucide-react';

import { Alert, AlertDescription } from '@/components/ui/alert';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

import { usePipelinePolling } from '../hooks/usePipelinePolling';
import { useUploadSessionContext } from '../UploadSessionProvider';
import { FileDropzone } from './FileDropzone';
import { FileList } from './FileList';
import { PipelineStatusCard } from './PipelineStatusCard';
import { UploadActions } from './UploadActions';

export function UploadPanel() {
  const uploadSession = useUploadSessionContext();
  const pollingState = usePipelinePolling(uploadSession.executionId);

  const isUploading = uploadSession.status.phase === 'uploading';
  const showPipelineCard =
    uploadSession.executionId !== null &&
    (uploadSession.status.phase === 'pipeline-running' ||
      uploadSession.status.phase === 'upload-complete');

  const uploadAlertVariant =
    uploadSession.status.phase === 'upload-error' ? 'destructive' : 'success';

  return (
    <div className="space-y-6">
      <Alert variant="info">
        <Info className="h-4 w-4" />
        <AlertDescription>
          <strong>How it works:</strong> Upload tender documents (PDF, Excel) →
          Pipeline automatically extracts BOQ items, classifies them, and
          detects discrepancies → Download results or ask questions in the Chat
          tab.
        </AlertDescription>
      </Alert>

      <Card>
        <CardContent className="space-y-6 pt-6">
          <FileDropzone
            onFilesSelected={uploadSession.actions.selectFiles}
            disabled={isUploading}
          />

          <FileList files={uploadSession.files} />

          {uploadSession.files.length > 0 && isUploading ? (
            <div className="space-y-2">
              <Progress value={uploadSession.overallProgress} />
              <p className="text-sm text-muted-foreground">
                {uploadSession.processedCount} / {uploadSession.files.length}{' '}
                files processed
              </p>
            </div>
          ) : null}

          {uploadSession.uploadMessage ? (
            <Alert variant={uploadAlertVariant}>
              <AlertDescription>{uploadSession.uploadMessage}</AlertDescription>
            </Alert>
          ) : null}

          <UploadActions
            canUpload={uploadSession.canUpload}
            isUploading={isUploading}
            showReset={uploadSession.showReset}
            onUpload={() => void uploadSession.actions.uploadAll()}
            onReset={uploadSession.actions.reset}
          />
        </CardContent>
      </Card>

      {showPipelineCard ? (
        <PipelineStatusCard
          executionId={uploadSession.executionId}
          pollingState={pollingState}
        />
      ) : null}
    </div>
  );
}
