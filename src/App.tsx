import { useState } from 'react';

import { AppShell } from '@/components/layout/AppShell';
import { ChatPanel } from '@/features/chat';
import { ResultsPanel } from '@/features/results';
import {
  UploadPanel,
  UploadSessionProvider,
  useUploadSessionContext,
} from '@/features/upload';
import type { AppTab } from '@/types/navigation';

function AppContent() {
  const [activeTab, setActiveTab] = useState<AppTab>('upload');
  const uploadSession = useUploadSessionContext();

  return (
    <AppShell activeTab={activeTab} onTabChange={setActiveTab}>
      {activeTab === 'upload' ? <UploadPanel /> : null}
      {activeTab === 'results' ? (
        <ResultsPanel
          enabled={activeTab === 'results'}
          currentExecutionId={uploadSession.executionId}
        />
      ) : null}
      {activeTab === 'chat' ? <ChatPanel /> : null}
    </AppShell>
  );
}

export function App() {
  return (
    <UploadSessionProvider>
      <AppContent />
    </UploadSessionProvider>
  );
}
