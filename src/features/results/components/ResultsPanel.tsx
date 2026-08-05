import { Download, FileText, Loader2 } from 'lucide-react';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

import { useReports } from '../hooks/useReports';
import { ReportCard } from './ReportCard';
import { ReportsEmptyState } from './ReportsEmptyState';

interface ResultsPanelProps {
  enabled: boolean;
  currentExecutionId: string | null;
}

function ResultsSkeleton() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-40 w-full rounded-xl" />
      <Skeleton className="h-40 w-full rounded-xl" />
    </div>
  );
}

export function ResultsPanel({ enabled, currentExecutionId }: ResultsPanelProps) {
  const { viewState } = useReports({ enabled, currentExecutionId });

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Download className="h-5 w-5 text-primary" />
          Pipeline Output Files
        </CardTitle>
        <CardDescription>
          Download the extracted BOQ data, discrepancy reports, and
          classification summaries.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {viewState.kind === 'loading' ? <ResultsSkeleton /> : null}

        {viewState.kind === 'processing' ? (
          <ReportsEmptyState
            icon="file"
            title="Pipeline is still processing"
            description="Auto-refreshing every 15 seconds. Results will appear here when processing completes."
          />
        ) : null}

        {viewState.kind === 'empty' ? (
          <ReportsEmptyState
            title="No reports yet"
            description="Upload documents to generate your first report."
          />
        ) : null}

        {viewState.kind === 'error' ? (
          <ReportsEmptyState
            title="Failed to load reports"
            description={viewState.message}
          />
        ) : null}

        {viewState.kind === 'reports' ? (
          <div className="space-y-4">
            {viewState.reports.map((report, index) => (
              <ReportCard
                key={report.execution_id ?? `${report.created_at}-${index}`}
                report={report}
                isLatest={index === 0}
              />
            ))}
          </div>
        ) : null}

        {viewState.kind === 'outputs' ? (
          <ul className="divide-y rounded-xl border">
            {viewState.outputs.map((output, index) => {
              const name = output.filename ?? output.name ?? 'Output file';
              const url = output.download_url ?? output.url ?? '#';

              return (
                <li
                  key={`${name}-${index}`}
                  className="flex items-center gap-3 px-4 py-3"
                >
                  <FileText className="h-4 w-4 text-muted-foreground" />
                  <a
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium text-primary hover:underline"
                  >
                    {name}
                  </a>
                </li>
              );
            })}
          </ul>
        ) : null}

        {viewState.kind === 'processing' ? (
          <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" />
            Checking pipeline status...
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}
