import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1048576) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1048576).toFixed(1)} MB`;
}

export function generateSessionId(): string {
  return (
    crypto.randomUUID?.().split('-')[0] ??
    Math.random().toString(36).slice(2, 14)
  );
}

export function isAcceptedFile(file: File): boolean {
  return /\.(pdf|xlsx|xls)$/i.test(file.name);
}

export function truncateFileList(files: string[], maxVisible = 3): string {
  if (files.length <= maxVisible) return files.join(', ');
  return `${files.slice(0, maxVisible).join(', ')} +${files.length - maxVisible} more`;
}
