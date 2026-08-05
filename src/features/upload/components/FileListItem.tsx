import { FileText } from 'lucide-react';

import { Progress } from '@/components/ui/progress';
import { formatFileSize } from '@/lib/utils';

import type { UploadFile } from '../types';
import { FileStatusBadge } from './FileStatusBadge';

interface FileListItemProps {
  file: UploadFile;
}

export function FileListItem({ file }: FileListItemProps) {
  const progressColor =
    file.status === 'done'
      ? '[&>div]:bg-success'
      : file.status === 'error'
        ? '[&>div]:bg-destructive'
        : '';

  return (
    <div className="flex items-center gap-3 rounded-lg border bg-muted/30 p-3">
      <FileText className="h-4 w-4 shrink-0 text-muted-foreground" />
      <span className="min-w-0 flex-1 truncate text-sm" title={file.file.name}>
        {file.file.name}
      </span>
      <span className="hidden text-xs text-muted-foreground sm:inline">
        {formatFileSize(file.file.size)}
      </span>
      <Progress
        value={file.progress}
        className={`hidden w-24 sm:block ${progressColor}`}
      />
      <FileStatusBadge status={file.status} />
    </div>
  );
}
