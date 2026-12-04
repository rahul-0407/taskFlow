import type { TaskStatusType } from "../schemas";

export interface ApiError {
  message: string;
  code?: string;
}

export interface ApiSuccess<T> {
  data: T;
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: PaginationMeta;
}

export interface TaskDto {
  id: string;
  userId: string;
  title: string;
  description: string | null;
  status: TaskStatusType;
  createdAt: string;
  updatedAt: string;
  completedAt: string | null;
}

export type {
  AuthUser,
  CreateTaskInput,
  HealthResponse,
  LoginInput,
  SignupInput,
  TaskQueryInput,
  TaskStatusType,
  UpdateTaskInput,
} from "../schemas";
