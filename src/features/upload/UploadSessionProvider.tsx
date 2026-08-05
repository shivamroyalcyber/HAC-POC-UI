import { createContext, useContext, type ReactNode } from 'react';

import { useUploadSession } from '@/features/upload/hooks/useUploadSession';

type UploadSessionContextValue = ReturnType<typeof useUploadSession>;

const UploadSessionContext = createContext<UploadSessionContextValue | null>(
  null,
);

interface UploadSessionProviderProps {
  children: ReactNode;
}

export function UploadSessionProvider({ children }: UploadSessionProviderProps) {
  const value = useUploadSession();
  return (
    <UploadSessionContext.Provider value={value}>
      {children}
    </UploadSessionContext.Provider>
  );
}

export function useUploadSessionContext() {
  const context = useContext(UploadSessionContext);
  if (!context) {
    throw new Error(
      'useUploadSessionContext must be used within UploadSessionProvider',
    );
  }
  return context;
}
