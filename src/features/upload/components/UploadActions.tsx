import { Loader2 } from 'lucide-react';

import { Button } from '@/components/ui/button';

interface UploadActionsProps {
  canUpload: boolean;
  isUploading: boolean;
  showReset: boolean;
  onUpload: () => void;
  onReset: () => void;
}

export function UploadActions({
  canUpload,
  isUploading,
  showReset,
  onUpload,
  onReset,
}: UploadActionsProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button
        type="button"
        onClick={onUpload}
        disabled={!canUpload || isUploading}
      >
        {isUploading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Uploading...
          </>
        ) : (
          'Upload Files'
        )}
      </Button>

      {showReset ? (
        <Button type="button" variant="outline" onClick={onReset}>
          New Upload
        </Button>
      ) : null}
    </div>
  );
}
