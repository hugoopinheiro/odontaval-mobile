// ─── Dashboard Types ──────────────────────────────────────────────────────────
// Based on DashboardController + DashboardServiceImpl

// GET /api/v1/dashboard/stats
export interface RecentEvaluationResponseDTO {
  id: number;
  title: string;
  grade: number;
  date: string;
  studentName: string;
  specialismName: string;
}

export interface DashboardStatsResponseDTO {
  totalStudents: number;
  totalEvaluations: number;
  evaluationsThisMonth: number;
  recentEvaluations: RecentEvaluationResponseDTO[];
}

// GET /api/v1/dashboard/semester?semester=2025.1
export interface SemesterKpisResponseDTO {
  totalEvaluations: number;
  totalStudents: number;
  totalProfessors: number;
  avgGrade: number;
}

export interface EvaluationOverTimeDatumDTO {
  month: string;       // "Jan", "Fev", etc.
  count: number;
  avgGrade: number;
}

export interface SpecialtyPerformanceDatumDTO {
  specialtyName: string;
  avgGrade: number;
  count: number;
}

export interface AverageTrendDatumDTO {
  month: string;
  avgGrade: number;
}

export interface ConceptDistributionDatumDTO {
  name: string;        // "Excelente", "Bom", "Regular", "Baixo"
  count: number;
  percentage: number;
  color: string;       // hex color from backend
  min: number;
  max: number;
}

export interface CriteriaComparisonDatumDTO {
  criterionName: string;  // "Pontualidade", etc.
  avgValue: number;       // already converted to 0–10 (10 + deduction)
  isMax: boolean;
  isMin: boolean;
}

export interface HeatmapCellDTO {
  week: number;
  dayOfWeek: number;
  count: number;
}

export interface TopStudentDatumDTO {
  studentId: string;
  studentName: string;
  avgGrade: number;
  evaluationCount: number;
}

export interface SemesterDashboardResponseDTO {
  semester: string;
  kpis: SemesterKpisResponseDTO;
  evaluationsOverTime: EvaluationOverTimeDatumDTO[];
  specialtyPerformance: SpecialtyPerformanceDatumDTO[];
  averageTrend: AverageTrendDatumDTO[];
  conceptDistribution: ConceptDistributionDatumDTO[];
  criteriaComparison: CriteriaComparisonDatumDTO[];
  heatmap: HeatmapCellDTO[];
  topStudents: TopStudentDatumDTO[];
  availableSemesters: string[];
}

// GET /api/v1/dashboard/class-averages?excludeStudentId=uuid
export interface ClassAveragesResponseDTO {
  punctuality: number;
  instrumental: number;
  boxOrganization: number;
  biosecurity: number;
  ethics: number;
  concept: number;
}
