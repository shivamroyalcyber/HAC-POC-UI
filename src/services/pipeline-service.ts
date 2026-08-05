import { apiClient } from '@/services/api-client';
import type { ExecuteRequest, ExecuteResponse, ExecutionsResponse } from '@/types/api';

export async function startPipeline(
  payload: ExecuteRequest,
): Promise<ExecuteResponse> {
  return apiClient.post<ExecuteResponse>('/execute', payload);
}

export async function fetchExecutions(): Promise<ExecutionsResponse> {
  return apiClient.get<ExecutionsResponse>('/executions');
}
