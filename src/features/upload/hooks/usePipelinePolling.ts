import { useCallback, useEffect, useRef, useState } from 'react';
import { toast } from 'sonner';

import { EXECUTION_STATUS, POLL_INTERVAL_MS } from '@/config/constants';
import { fetchExecutions } from '@/services/pipeline-service';

import type { PipelinePollingState, PipelinePollStatus } from '../types';

function findExecution(
  executions: Array<{ name?: string; execution_id?: string; status: string }>,
  executionId: string,
) {
  return executions.find(
    (execution) =>
      (execution.name ?? execution.execution_id) === executionId,
  );
}

export function usePipelinePolling(executionId: string | null) {
  const [state, setState] = useState<PipelinePollingState>({
    status: 'idle',
    message: '',
  });
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const clearPolling = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    clearPolling();

    if (!executionId) {
      setState({ status: 'idle', message: '' });
      return;
    }

    setState({
      status: 'running',
      message: `Pipeline running... Execution: ${executionId}. This takes 5-8 minutes.`,
    });

    const poll = async () => {
      try {
        const data = await fetchExecutions();
        const executions = data.executions ?? [];
        const current = findExecution(executions, executionId);

        if (!current) return;

        if (current.status === EXECUTION_STATUS.SUCCEEDED) {
          clearPolling();
          const message =
            'Pipeline completed successfully! Click "Download Results" tab.';
          setState({ status: 'succeeded', message });
          toast.success('Pipeline completed successfully');
          return;
        }

        if (current.status === EXECUTION_STATUS.FAILED) {
          clearPolling();
          const message = 'Pipeline failed. Please try again or check logs.';
          setState({ status: 'failed', message });
          toast.error('Pipeline failed');
        }
      } catch {
        // Ignore polling errors — same as prototype
      }
    };

    void poll();
    intervalRef.current = setInterval(() => {
      void poll();
    }, POLL_INTERVAL_MS);

    return clearPolling;
  }, [clearPolling, executionId]);

  return state;
}

export type { PipelinePollStatus };
