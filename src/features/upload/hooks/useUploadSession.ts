import { useCallback, useMemo, useState } from 'react';
import { toast } from 'sonner';

import {
  requestUploadUrl,
  startPipeline,
  uploadFileToS3,
} from '@/services';
import { generateSessionId, isAcceptedFile } from '@/lib/utils';

import type { UploadFile, UploadSessionStatus } from '../types';

function createUploadFile(file: File): UploadFile {
  return {
    id: crypto.randomUUID(),
    file,
    status: 'pending',
    progress: 0,
  };
}

export function useUploadSession() {
  const [files, setFiles] = useState<UploadFile[]>([]);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [executionId, setExecutionId] = useState<string | null>(null);
  const [status, setStatus] = useState<UploadSessionStatus>({ phase: 'idle' });
  const [uploadMessage, setUploadMessage] = useState<string | null>(null);
  const [showReset, setShowReset] = useState(false);

  const selectFiles = useCallback((incoming: File[]) => {
    const accepted = incoming.filter(isAcceptedFile);

    if (accepted.length === 0) {
      setUploadMessage('Only PDF and Excel files are accepted.');
      toast.error('Only PDF and Excel files are accepted.');
      return;
    }

    const newSessionId = generateSessionId();
    setFiles(accepted.map(createUploadFile));
    setSessionId(newSessionId);
    setExecutionId(null);
    setStatus({ phase: 'files-selected', sessionId: newSessionId });
    setUploadMessage(null);
    setShowReset(false);
  }, []);

  const uploadAll = useCallback(async () => {
    if (!files.length || !sessionId) return;

    setStatus({ phase: 'uploading' });
    setUploadMessage(null);

    let done = 0;
    let fail = 0;
    const updatedFiles = [...files];

    for (let index = 0; index < updatedFiles.length; index++) {
      const uploadFile = updatedFiles[index];
      uploadFile.status = 'uploading';
      setFiles([...updatedFiles]);

      try {
        const data = await requestUploadUrl({
          filename: uploadFile.file.name,
          content_type: uploadFile.file.type || 'application/octet-stream',
          session_id: sessionId,
        });

        await uploadFileToS3(data.upload_url, uploadFile.file, (percent) => {
          uploadFile.progress = percent;
          setFiles([...updatedFiles]);
        });

        done++;
        uploadFile.progress = 100;
        uploadFile.status = 'done';
      } catch {
        fail++;
        uploadFile.progress = 100;
        uploadFile.status = 'error';
      }

      setFiles([...updatedFiles]);
    }

    if (fail === 0) {
      const successMessage = `All ${done} file(s) uploaded successfully. Starting pipeline...`;
      setUploadMessage(successMessage);
      setShowReset(true);
      toast.success(successMessage);

      try {
        const result = await startPipeline({ session_id: sessionId });
        const newExecutionId = result.execution_id ?? null;
        setExecutionId(newExecutionId);

        if (newExecutionId) {
          setStatus({
            phase: 'pipeline-running',
            executionId: newExecutionId,
            sessionId,
          });
        } else {
          setStatus({ phase: 'upload-complete', sessionId });
        }
      } catch (error) {
        const message =
          error instanceof Error
            ? `Failed to start pipeline: ${error.message}`
            : 'Failed to start pipeline.';
        setUploadMessage(message);
        toast.error(message);
      }
    } else {
      const errorMessage = `${fail} file(s) failed to upload.`;
      setUploadMessage(errorMessage);
      setStatus({ phase: 'upload-error', message: errorMessage });
      toast.error(errorMessage);
    }
  }, [files, sessionId]);

  const reset = useCallback(() => {
    setFiles([]);
    setSessionId(null);
    setExecutionId(null);
    setStatus({ phase: 'idle' });
    setUploadMessage(null);
    setShowReset(false);
  }, []);

  const overallProgress = useMemo(() => {
    if (!files.length) return 0;
    const processed = files.filter(
      (file) => file.status === 'done' || file.status === 'error',
    ).length;
    return Math.round((processed / files.length) * 100);
  }, [files]);

  const processedCount = useMemo(
    () =>
      files.filter(
        (file) => file.status === 'done' || file.status === 'error',
      ).length,
    [files],
  );

  const canUpload =
    files.length > 0 &&
    status.phase !== 'uploading' &&
    status.phase !== 'pipeline-running';

  return {
    files,
    sessionId,
    executionId,
    status,
    uploadMessage,
    showReset,
    overallProgress,
    processedCount,
    canUpload,
    actions: {
      selectFiles,
      uploadAll,
      reset,
    },
  };
}
