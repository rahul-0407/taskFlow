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
  totalSeconds: number;
  hasTimeLogs?: boolean;
}

export interface ActiveTimerDto {
  id: string;
  taskId: string;
  taskTitle: string;
  taskStatus: TaskStatusType;
  startTime: string;
  isActive: true;
}

export interface TimeLogDto {
  id: string;
  userId: string;
  taskId: string;
  taskTitle?: string;
  startTime: string;
  endTime: string | null;
  duration: number | null;
  createdAt: string;
}

export interface DailySummaryTaskBreakdownItem {
  taskId: string;
  title: string;
  status: TaskStatusType;
  trackedSeconds: number;
  completedAt: string | null;
}

export interface DailySummaryDto {
  date: string;
  timezone: string;
  totalTrackedSeconds: number;
  tasksWorkedOnCount: number;
  completedTodayCount: number;
  counts: {
    pending: number;
    inProgress: number;
    completed: number;
  };
  tasksWorkedOn: DailySummaryTaskBreakdownItem[];
  tasksByStatus: {
    pending: TaskDto[];
    inProgress: TaskDto[];
    completed: TaskDto[];
  };
}

export type {
  AuthUser,
  CreateTaskInput,
  DailySummaryQueryInput,
  HealthResponse,
  LoginInput,
  SignupInput,
  SuggestTaskInput,
  SuggestTaskSuggestion,
  TaskQueryInput,
  TaskStatusType,
  TimeLogQueryInput,
  UpdateTaskInput,
} from "../schemas";
