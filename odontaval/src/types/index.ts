// ─── Auth ────────────────────────────────────────────────────────────────────

// API returns roles as objects {id, name}
export type UserRoleName = "ADMIN" | "PROFESSOR" | "STUDENT";

export interface UserRoleObject {
  id: number;
  name: UserRoleName;
}

export interface User {
  id: string;
  name: string;
  email: string;
  roles: UserRoleObject[];
  createdAt?: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
}

export interface LoginPayload {
  email: string;
  password: string;
}

// Register only accepts name/email/password per spec
export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  confirmPassword: string; // frontend only, stripped before sending
}

export interface LoginResponse {
  success: boolean;
  code: number;
  data: {
    userId: string;
    userRole: string; // returned by AuthController
    token: string;
  };
}

export interface RegisterResponse {
  success: boolean;
  message: string;
  code: number;
}

// ─── Specialism ──────────────────────────────────────────────────────────────

export interface Specialism {
  id: number;
  name: string;
  description?: string;
}

// ─── Evaluation ──────────────────────────────────────────────────────────────
// Mirrors EvaluationResponseDTO from backend exactly

export interface Evaluation {
  id: number;
  title: string;
  punctuality: number;
  instrumental: number;
  boxOrganization: number;
  biosecurity: number;
  ethics: number;
  concept: number;
  grade: number;
  observations?: string;
  evaluationNumber?: string;
  date: string;
  academicSemester: string;
  goals?: string;
  box?: string;
  procedurePerformed?: string;
  // Flat IDs
  professorId: string;
  studentId: string;
  specialismId: number;
  // Denormalized name fields returned by backend
  professorName?: string;
  studentName?: string;
  studentEmail?: string;
  specialismName?: string;
  // Soft-delete
  deleted?: boolean;
}

// List response shares the same shape as detail
export type EvaluationListItem = Evaluation;

export interface CreateEvaluationPayload {
  title: string;
  punctuality: number;
  instrumental: number;
  boxOrganization: number;
  biosecurity: number;
  ethics: number;
  concept: number;
  grade: number;
  observations?: string;
  evaluationNumber?: string;
  date: string;
  academicSemester: string;
  goals?: string;
  box?: string;
  procedurePerformed?: string;
  studentId: string;
  specialismId: number;
}

export type UpdateEvaluationPayload = CreateEvaluationPayload;

// ─── API Generic ─────────────────────────────────────────────────────────────

export interface ApiResponse<T> {
  success: boolean;
  code: number;
  data: T;
}

export interface ApiListResponse<T> {
  success: boolean;
  code: number;
  data: T[];
}

// ─── Charts ──────────────────────────────────────────────────────────────────
// These endpoints are mocked — not in official spec

export interface ChartBySpecialism {
  specialismName: string;
  count: number;
}

export interface ChartByPeriod {
  period: string;
  avgConcept: number;
}

// ─── Dashboard ───────────────────────────────────────────────────────────────

export interface DashboardStats {
  [key: string]: unknown;
}
