/**
 * Replicates the web frontend's studentDashboardService.ts logic for React Native.
 * Uses the same 3 endpoints:
 *   - GET /api/v1/evaluations?studentId=:id
 *   - GET /api/v1/dashboard/class-averages?excludeStudentId=:id
 *   - (user data from auth store — no extra call needed on mobile)
 *
 * All chart data is computed locally from raw evaluations — no dashboard/semester endpoint needed.
 */

import { api } from "@/lib/api";
import { Evaluation } from "@/types";
import { ClassAveragesResponseDTO } from "@/types/dashboard";

// ─── Types ────────────────────────────────────────────────────────────────────

export type CriterionKey =
  | "punctuality"
  | "instrumental"
  | "boxOrganization"
  | "biosecurity"
  | "ethics"
  | "concept";

export const CRITERIA_LABELS: Record<CriterionKey, string> = {
  punctuality: "Pontualidade",
  instrumental: "Instrumental",
  boxOrganization: "Organização",
  biosecurity: "Biossegurança",
  ethics: "Ética",
  concept: "Conceito",
};

export interface EnrichedEvaluation extends Evaluation {
  professorName: string;
  specialismName: string;
}

export interface OverviewStats {
  avgGrade: number;
  totalEvaluations: number;
  bestCriterion: { label: string; value: number };
  worstCriterion: { label: string; value: number };
  trend: "up" | "stable" | "down";
  trendDelta: number;
}

export interface RadarDatum {
  label: string;
  value: number; // 0–10 scale
}

export interface ProgressDatum {
  date: string;
  grade: number;
}

export interface SpecialtyDatum {
  specialty: string;
  avg: number;
  count: number;
}

export interface ComparisonDatum {
  label: string;
  student: number;
  turma: number;
}

export interface PeriodStats {
  period: string;
  count: number;
  avgGrade: number;
  min: number;
  max: number;
}

export interface StudentDashboardData {
  enrichedEvals: EnrichedEvaluation[];
  classAverages: ClassAveragesResponseDTO;
  overviewStats: OverviewStats;
  radarData: RadarDatum[];
  progressData: ProgressDatum[];
  specialtyData: SpecialtyDatum[];
  comparisonData: ComparisonDatum[];
  periodStats: PeriodStats[];
  availableSemesters: string[];
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function avg(values: number[]): number {
  if (values.length === 0) return 0;
  return values.reduce((s, v) => s + v, 0) / values.length;
}

function round1(n: number): number {
  return Math.round(n * 10) / 10;
}

function getCriterion(e: EnrichedEvaluation, key: CriterionKey): number {
  return e[key] as number;
}

function toEnriched(ev: Evaluation): EnrichedEvaluation {
  return {
    ...ev,
    professorName: (ev as any).professorName ?? "—",
    specialismName: (ev as any).specialismName ?? "Especialidade",
  };
}

// ─── Computation functions (same logic as web) ────────────────────────────────

export function computeOverviewStats(evals: EnrichedEvaluation[]): OverviewStats {
  if (evals.length === 0) {
    return {
      avgGrade: 0,
      totalEvaluations: 0,
      bestCriterion: { label: "-", value: 0 },
      worstCriterion: { label: "-", value: 0 },
      trend: "stable",
      trendDelta: 0,
    };
  }

  const avgGrade = round1(avg(evals.map((e) => e.grade)));

  const criteriaAvgs = (Object.keys(CRITERIA_LABELS) as CriterionKey[]).map((key) => ({
    label: CRITERIA_LABELS[key],
    value: round1(avg(evals.map((e) => getCriterion(e, key)))),
  }));

  // Criteria are penalties (negative) — best = closest to 0, worst = most negative
  const best = criteriaAvgs.reduce((a, b) => (a.value >= b.value ? a : b));
  const worst = criteriaAvgs.reduce((a, b) => (a.value <= b.value ? a : b));

  let trend: "up" | "stable" | "down" = "stable";
  let trendDelta = 0;

  if (evals.length >= 4) {
    const sorted = [...evals]
      .filter((e) => e.date)
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    if (sorted.length >= 4) {
      const half = Math.floor(sorted.length / 2);
      const recentAvg = avg(sorted.slice(-half).map((e) => e.grade));
      const olderAvg = avg(sorted.slice(0, half).map((e) => e.grade));
      const delta = recentAvg - olderAvg;
      trendDelta = round1(Math.abs(delta));
      if (delta > 0.3) trend = "up";
      else if (delta < -0.3) trend = "down";
    }
  }

  return {
    avgGrade,
    totalEvaluations: evals.length,
    bestCriterion: best,
    worstCriterion: worst,
    trend,
    trendDelta,
  };
}

export function computeRadarData(evals: EnrichedEvaluation[]): RadarDatum[] {
  if (evals.length === 0) return [];
  return (Object.keys(CRITERIA_LABELS) as CriterionKey[]).map((key) => ({
    label: CRITERIA_LABELS[key],
    // Convert penalty to 0–10: 10 + avg(negative deductions)
    value: round1(10 + avg(evals.map((e) => getCriterion(e, key)))),
  }));
}

export function computeProgressData(evals: EnrichedEvaluation[]): ProgressDatum[] {
  return [...evals]
    .filter((e) => e.date)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .map((e) => ({
      date: new Date(e.date + "T12:00:00").toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "short",
      }),
      grade: e.grade,
    }));
}

export function computeSpecialtyData(evals: EnrichedEvaluation[]): SpecialtyDatum[] {
  const bySpecialty: Record<string, number[]> = {};
  for (const e of evals) {
    if (!bySpecialty[e.specialismName]) bySpecialty[e.specialismName] = [];
    bySpecialty[e.specialismName].push(e.grade);
  }
  return Object.entries(bySpecialty)
    .map(([specialty, values]) => ({
      specialty,
      avg: round1(avg(values)),
      count: values.length,
    }))
    .sort((a, b) => b.avg - a.avg);
}

export function computeClassComparison(
  studentEvals: EnrichedEvaluation[],
  classAverages: ClassAveragesResponseDTO
): ComparisonDatum[] {
  if (studentEvals.length === 0) return [];
  return (Object.keys(CRITERIA_LABELS) as CriterionKey[]).map((key) => ({
    label: CRITERIA_LABELS[key],
    student: round1(10 + avg(studentEvals.map((e) => getCriterion(e, key)))),
    turma: round1(10 + (classAverages[key as keyof ClassAveragesResponseDTO] as number)),
  }));
}

export function computePeriodStats(evals: EnrichedEvaluation[]): PeriodStats[] {
  const PERIODS = ["AV1", "AV2", "AV3"];
  return PERIODS.flatMap((period) => {
    const periodEvals = evals.filter((e) => e.evaluationNumber === period);
    if (periodEvals.length === 0) return [];
    const grades = periodEvals.map((e) => e.grade);
    return [
      {
        period,
        count: periodEvals.length,
        avgGrade: round1(avg(grades)),
        min: Math.min(...grades),
        max: Math.max(...grades),
      },
    ];
  });
}

// ─── Main fetch function ──────────────────────────────────────────────────────

export async function fetchStudentDashboardData(
  studentId: string
): Promise<StudentDashboardData> {
  const [evalsRes, classAvgsRes] = await Promise.all([
    api.get(`/api/v1/evaluations`, { params: { studentId } }),
    api.get(`/api/v1/dashboard/class-averages`, {
      params: { excludeStudentId: studentId },
    }),
  ]);

  const evaluations: Evaluation[] = evalsRes.data?.data ?? [];
  const classAverages: ClassAveragesResponseDTO = classAvgsRes.data?.data ?? {
    punctuality: 0,
    instrumental: 0,
    boxOrganization: 0,
    biosecurity: 0,
    ethics: 0,
    concept: 0,
  };

  const enrichedEvals = evaluations.map(toEnriched);

  const availableSemesters = [
    ...new Set(enrichedEvals.map((e) => e.academicSemester)),
  ]
    .filter(Boolean)
    .sort()
    .reverse();

  return {
    enrichedEvals,
    classAverages,
    overviewStats: computeOverviewStats(enrichedEvals),
    radarData: computeRadarData(enrichedEvals),
    progressData: computeProgressData(enrichedEvals),
    specialtyData: computeSpecialtyData(enrichedEvals),
    comparisonData: computeClassComparison(enrichedEvals, classAverages),
    periodStats: computePeriodStats(enrichedEvals),
    availableSemesters,
  };
}
