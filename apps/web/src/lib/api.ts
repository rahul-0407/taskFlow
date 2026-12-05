import type {
  ActiveTimerDto,
  ApiError,
  ApiSuccess,
  AuthUser,
  CreateTaskInput,
  DailySummaryDto,
  HealthResponse,
  LoginInput,
  PaginatedResponse,
  SignupInput,
  SuggestTaskInput,
  SuggestTaskSuggestion,
  TaskDto,
  TaskQueryInput,
  TimeLogDto,
  TimeLogQueryInput,
  UpdateTaskInput,
} from "@taskflow/shared";

const API_BASE_URL = (
  import.meta.env.VITE_API_URL ?? "http://localhost:4000"
).replace(/\/+$/, "");

export class ApiClientError extends Error {
  readonly status: number;
  readonly code: string;
  readonly isNetworkError: boolean;

  constructor(
    message: string,
    status: number,
    code = "API_ERROR",
    isNetworkError = false
  ) {
    super(message);
    this.name = "ApiClientError";
    this.status = status;
    this.code = code;
    this.isNetworkError = isNetworkError;
  }
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE_URL}${path.startsWith("/") ? path : `/${path}`}`;
  const headers = new Headers(options.headers);

  if (options.body !== undefined && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  let response: Response;
  try {
    response = await fetch(url, {
      ...options,
      headers,
      credentials: "include",
    });
  } catch (err) {
    if (err instanceof Error && err.name === "AbortError") {
      throw err;
    }
    throw new ApiClientError(
      "Unable to reach the server. Please check your connection and try again.",
      0,
      "NETWORK_ERROR",
      true
    );
  }

  let payload: unknown = null;
  const contentType = response.headers.get("content-type") ?? "";
  if (contentType.includes("application/json")) {
    try {
      payload = await response.json();
    } catch {
      payload = null;
    }
  }

  if (!response.ok) {
    const errBody = payload as Partial<ApiError> | null;
    const message =
      errBody && typeof errBody.message === "string"
        ? errBody.message
        : `Request failed with status ${response.status}`;
    const code =
      errBody && typeof errBody.code === "string"
        ? errBody.code
        : "HTTP_ERROR";

    throw new ApiClientError(message, response.status, code, false);
  }

  return payload as T;
}

export const authApi = {
  signup(input: SignupInput) {
    return apiRequest<ApiSuccess<{ user: AuthUser }>>("/api/auth/signup", {
      method: "POST",
      body: JSON.stringify(input),
    });
  },

  login(input: LoginInput) {
    return apiRequest<ApiSuccess<{ user: AuthUser }>>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify(input),
    });
  },

  logout() {
    return apiRequest<ApiSuccess<{ message: string }>>("/api/auth/logout", {
      method: "POST",
    });
  },

  me() {
    return apiRequest<ApiSuccess<{ user: AuthUser }>>("/api/auth/me", {
      method: "GET",
    });
  },

  health() {
    return apiRequest<HealthResponse>("/api/health", {
      method: "GET",
    });
  },
};

export const timerApi = {
  getActive() {
    return apiRequest<ApiSuccess<ActiveTimerDto | null>>("/api/timer/active", {
      method: "GET",
    });
  },

  start(taskId: string) {
    return apiRequest<ApiSuccess<ActiveTimerDto>>(
      `/api/tasks/${encodeURIComponent(taskId)}/timer/start`,
      {
        method: "POST",
      }
    );
  },

  stop(taskId: string) {
    return apiRequest<ApiSuccess<TimeLogDto>>(
      `/api/tasks/${encodeURIComponent(taskId)}/timer/stop`,
      {
        method: "POST",
      }
    );
  },
};

function toQueryString(params: Record<string, string | number | undefined>): string {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== "") {
      search.set(key, String(value));
    }
  }
  const qs = search.toString();
  return qs ? `?${qs}` : "";
}

export const taskApi = {
  list(query: Partial<TaskQueryInput> = {}, signal?: AbortSignal) {
    const qs = toQueryString({
      page: query.page,
      limit: query.limit,
      status: query.status,
      search: query.search,
      sortBy: query.sortBy,
      sortOrder: query.sortOrder,
    });
    return apiRequest<PaginatedResponse<TaskDto>>(`/api/tasks${qs}`, {
      method: "GET",
      signal,
    });
  },

  getById(taskId: string, signal?: AbortSignal) {
    return apiRequest<ApiSuccess<TaskDto>>(
      `/api/tasks/${encodeURIComponent(taskId)}`,
      {
        method: "GET",
        signal,
      }
    );
  },

  create(input: CreateTaskInput) {
    return apiRequest<ApiSuccess<TaskDto>>("/api/tasks", {
      method: "POST",
      body: JSON.stringify(input),
    });
  },

  update(taskId: string, input: UpdateTaskInput) {
    return apiRequest<ApiSuccess<TaskDto>>(
      `/api/tasks/${encodeURIComponent(taskId)}`,
      {
        method: "PATCH",
        body: JSON.stringify(input),
      }
    );
  },

  remove(taskId: string) {
    return apiRequest<ApiSuccess<{ id: string }>>(
      `/api/tasks/${encodeURIComponent(taskId)}`,
      {
        method: "DELETE",
      }
    );
  },

  getTimeLogs(taskId: string, query: Partial<TimeLogQueryInput> = {}) {
    const qs = toQueryString({
      page: query.page,
      limit: query.limit,
      from: query.from,
      to: query.to,
    });
    return apiRequest<PaginatedResponse<TimeLogDto>>(
      `/api/tasks/${encodeURIComponent(taskId)}/time-logs${qs}`,
      {
        method: "GET",
      }
    );
  },
};

export const summaryApi = {
  daily(date?: string, tz?: string) {
    const qs = toQueryString({ date, tz });
    return apiRequest<ApiSuccess<DailySummaryDto>>(`/api/summary/daily${qs}`, {
      method: "GET",
      headers: tz ? { "x-timezone": tz } : undefined,
    });
  },
};

export const timeLogApi = {
  list(query: Partial<TimeLogQueryInput> = {}) {
    const qs = toQueryString({
      page: query.page,
      limit: query.limit,
      taskId: query.taskId,
      from: query.from,
      to: query.to,
    });
    return apiRequest<PaginatedResponse<TimeLogDto>>(`/api/time-logs${qs}`, {
      method: "GET",
    });
  },
};

export const aiApi = {
  suggestTask(input: SuggestTaskInput) {
    return apiRequest<ApiSuccess<SuggestTaskSuggestion>>(
      "/api/ai/suggest-task",
      {
        method: "POST",
        body: JSON.stringify(input),
      }
    );
  },
};
