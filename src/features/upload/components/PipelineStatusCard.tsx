import { AlertCircle, CheckCircle2, Info, Loader2 } from 'lucide-react';

import { Alert, AlertDescription } from '@/components/ui/alert';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { PipelinePollingState } from '@/features/upload/types';

interface PipelineStatusCardProps {
  executionId: string | null;
  pollingState: PipelinePollingState;
}

function getAlertVariant(status: PipelinePollingState['status']) {
  if (status === 'succeeded') return 'success';
  if (status === 'failed') return 'destructive';
  return 'info';
}

function StatusIcon({ status }: { status: PipelinePollingState['status'] }) {
  if (status === 'succeeded') return <CheckCircle2 className="h-4 w-4" />;
  if (status === 'failed') return <AlertCircle className="h-4 w-4" />;
  if (status === 'running') return <Loader2 className="h-4 w-4 animate-spin" />;
  return <Info className="h-4 w-4" />;
}

export function PipelineStatusCard({
  executionId,
  pollingState,
}: PipelineStatusCardProps) {
  if (!executionId) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Pipeline Status</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Alert variant={getAlertVariant(pollingState.status)} aria-live="polite">
          <StatusIcon status={pollingState.status} />
          <AlertDescription>{pollingState.message}</AlertDescription>
        </Alert>
        <div id="exec-table-container" className="hidden" aria-hidden="true" />
      </CardContent>
    </Card>
  );
}
