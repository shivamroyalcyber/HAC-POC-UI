import { FileText, Inbox } from 'lucide-react';

interface ReportsEmptyStateProps {
  title: string;
  description: string;
  icon?: 'inbox' | 'file';
}

export function ReportsEmptyState({
  title,
  description,
  icon = 'inbox',
}: ReportsEmptyStateProps) {
  const Icon = icon === 'file' ? FileText : Inbox;

  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed bg-muted/20 px-6 py-16 text-center">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-muted">
        <Icon className="h-6 w-6 text-muted-foreground" />
      </div>
      <h3 className="text-base font-medium">{title}</h3>
      <p className="mt-2 max-w-md text-sm text-muted-foreground">{description}</p>
    </div>
  );
}
