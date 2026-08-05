import { apiClient } from '@/services/api-client';
import type { OutputsResponse, ReportsResponse } from '@/types/api';

export async function fetchReports(): Promise<ReportsResponse> {
  return apiClient.get<ReportsResponse>('/reports');
}

export async function fetchOutputs(
  executionId: string,
): Promise<OutputsResponse> {
  return apiClient.get<OutputsResponse>(
    `/outputs/${encodeURIComponent(executionId)}`,
  );
}
