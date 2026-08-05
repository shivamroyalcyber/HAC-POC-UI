import type { UploadFile } from '../types';
import { FileListItem } from './FileListItem';

interface FileListProps {
  files: UploadFile[];
}

export function FileList({ files }: FileListProps) {
  if (!files.length) return null;

  return (
    <div className="space-y-2" aria-label="Selected files">
      {files.map((file) => (
        <FileListItem key={file.id} file={file} />
      ))}
    </div>
  );
}
