import { useCallback, useEffect, useRef, useState } from 'react';

import { EXECUTION_STATUS, POLL_INTERVAL_MS } from '@/config/constants';
import { fetchExecutions } from '@/services/pipeline-service';
import { fetchOutputs, fetchReports } from '@/services/reports-service';
import type { OutputFile, Report } from '@/types/api';

import type { ReportsViewState } from '../types';

function findExecution(
  executions: Array<{ name?: string; execution_id?: string; status: string }>,
  executionId: string,
) {
  return executions.find(
    (execution) =>
      (execution.name ?? execution.execution_id) === executionId,
  );
}

interface UseReportsOptions {
  enabled: boolean;
  currentExecutionId: string | null;
}

export function useReports({ enabled, currentExecutionId }: UseReportsOptions) {
  const [viewState, setViewState] = useState<ReportsViewState>({
    kind: 'loading',
  });
  const refreshTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearRefreshTimeout = useCallback(() => {
    if (refreshTimeoutRef.current) {
      clearTimeout(refreshTimeoutRef.current);
      refreshTimeoutRef.current = null;
    }
  }, []);

  const loadResults = useCallback(async () => {
    setViewState({ kind: 'loading' });

    try {
      let reports: Report[] = [];

      try {
        const data = await fetchReports();
        reports = data.reports ?? [];
      } catch {
        // /reports endpoint might not be deployed yet — fall back to current session only
      }

      if (reports.length === 0 && currentExecutionId) {
        try {
          const executionData = await fetchExecutions();
          const executions = executionData.executions ?? [];
          const current = findExecution(executions, currentExecutionId);

          if (current?.status === EXECUTION_STATUS.RUNNING) {
            setViewState({ kind: 'processing' });
            clearRefreshTimeout();
            refreshTimeoutRef.current = setTimeout(() => {
              void loadResults();
            }, POLL_INTERVAL_MS);
            return;
          }
        } catch {
          // Ignore execution lookup errors
        }
      }

      if (reports.length > 0) {
        setViewState({ kind: 'reports', reports });
        return;
      }

      if (currentExecutionId) {
        try {
          const outputs = await fetchOutputs(currentExecutionId);
          const files = outputs.files ?? outputs.outputs ?? [];

          if (files.length > 0) {
            setViewState({ kind: 'outputs', outputs: files as OutputFile[] });
            return;
          }
        } catch {
          // Ignore outputs fallback errors
        }
      }

      setViewState({ kind: 'empty' });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Failed to load reports.';
      setViewState({ kind: 'error', message });
    }
  }, [clearRefreshTimeout, currentExecutionId]);

  useEffect(() => {
    clearRefreshTimeout();

    if (enabled) {
      void loadResults();
    }

    return clearRefreshTimeout;
  }, [clearRefreshTimeout, enabled, loadResults]);

  return {
    viewState,
    refetch: loadResults,
  };
}
