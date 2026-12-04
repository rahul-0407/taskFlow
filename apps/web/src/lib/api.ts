import type { ApiError, HealthResponse } from "@taskflow/shared";

const API_BASE_URL =
  import.meta.env.VITE_API_URL ?? "http://localhost:4000";

export interface ApiClientConfig {
  baseUrl: string;
}

export const apiConfig: ApiClientConfig = {
  baseUrl: API_BASE_URL,
};

/**
 * Prepared API client structure for future backend integration.
 * Requests are intentionally not wired until backend endpoints are implemented.
 */
export const apiClient = {
  async getHealth(): Promise<HealthResponse> {
    return {
      status: "ok",
      timestamp: new Date().toISOString(),
    };
  },

  formatError(error: unknown): ApiError {
    if (error instanceof Error) {
      return { message: error.message };
    }
    return { message: "An unexpected error occurred" };
  },
};
