import { Download, FileText } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn, truncateFileList } from '@/lib/utils';
import type { Report } from '@/types/api';

interface ReportCardProps {
  report: Report;
  isLatest?: boolean;
}

export function ReportCard({ report, isLatest = false }: ReportCardProps) {
  const date = report.created_at
    ? new Date(report.created_at).toLocaleString()
    : '—';

  const fileNames = (report.files_uploaded ?? []).map((file) =>
    file.split('/').pop() ?? file,
  );

  const downloads = report.download_urls ?? [];

  return (
    <article
      className={cn(
        'rounded-xl border p-6 shadow-sm transition-colors',
        isLatest
          ? 'border-primary/30 bg-gradient-to-br from-primary/5 to-primary/10'
          : 'border-border bg-card',
      )}
    >
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="text-base font-semibold text-primary">
            {isLatest ? 'Latest Report' : 'Report'}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">{date}</p>
        </div>
        {report.execution_id ? (
          <code className="rounded-md bg-muted px-2 py-1 text-xs text-muted-foreground">
            {report.execution_id}
          </code>
        ) : null}
      </div>

      <div className="mb-4 flex items-start gap-2 text-sm text-muted-foreground">
        <FileText className="mt-0.5 h-4 w-4 shrink-0" />
        <span>{truncateFileList(fileNames)}</span>
      </div>

      <Badge variant="success" className="mb-4">
        {report.items_count ?? 0} BOQ items extracted
      </Badge>

      <div className="border-t pt-4">
        {downloads.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {downloads.map((download) => (
              <Button key={download.url} asChild variant="default" size="sm">
                <a href={download.url} target="_blank" rel="noreferrer">
                  <Download className="h-4 w-4" />
                  {download.name}
                </a>
              </Button>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">No download available</p>
        )}
      </div>
    </article>
  );
}
