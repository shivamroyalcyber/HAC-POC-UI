import { CheckCircle2, Loader2, XCircle } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import type { FileUploadStatus } from '@/features/upload/types';

interface FileStatusBadgeProps {
  status: FileUploadStatus;
}

const STATUS_CONFIG: Record<
  FileUploadStatus,
  { label: string; icon?: typeof Loader2; variant: 'secondary' | 'success' | 'destructive' }
> = {
  pending: { label: 'Pending', variant: 'secondary' },
  uploading: { label: 'Uploading', icon: Loader2, variant: 'secondary' },
  done: { label: 'Done', icon: CheckCircle2, variant: 'success' },
  error: { label: 'Failed', icon: XCircle, variant: 'destructive' },
};

export function FileStatusBadge({ status }: FileStatusBadgeProps) {
  const config = STATUS_CONFIG[status];
  const Icon = config.icon;

  return (
    <Badge variant={config.variant} className="min-w-[72px] justify-center gap-1">
      {Icon ? (
        <Icon className={status === 'uploading' ? 'h-3 w-3 animate-spin' : 'h-3 w-3'} />
      ) : null}
      {config.label}
    </Badge>
  );
}
