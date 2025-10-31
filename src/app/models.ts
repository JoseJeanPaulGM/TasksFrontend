export type Role = 'Admin'|'User';

// --- Auth
export interface LoginRequest { username: string; password: string; }
export interface LoginResponse {
  accessToken: string; tokenType: string; expiresAt: string;
  username: string; role: Role;
}

// --- Tasks
export interface Task {
  id: number; title: string; description?: string|null;
  isComplete: boolean;
  createdAt: string; updatedAt: string; completedAt?: string|null;
  userId: number;
}
export interface PaginationMeta {
  page: number; pageSize: number; totalCount: number;
  totalPages: number; hasNext: boolean; hasPrevious: boolean;
}
export interface Paged<T> { data: T[]; pagination: PaginationMeta; }
export interface TaskCreateDto { title: string; description?: string|null; isComplete: boolean; }
export interface TaskUpdateDto extends TaskCreateDto {}

// --- Stats
export interface StatsDto {
  total: number; completed: number; pending: number; windowDays: number;
  labels: string[];            // : ['2025-10-25', ...]
  createdPerDay: number[];     // altas por día
  completedPerDay: number[];   // completadas por día
  pendingSeries: number[];     // burndown (pendientes)
}
