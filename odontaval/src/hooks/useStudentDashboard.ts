import { useQuery } from "@tanstack/react-query";
import { fetchStudentDashboardData, computeOverviewStats, computeRadarData, computeProgressData, computeSpecialtyData, computeClassComparison, computePeriodStats } from "@/services/studentDashboardService";
import { useMemo } from "react";

export function useStudentDashboard(studentId?: string) {
  return useQuery({
    queryKey: ["student-dashboard", studentId],
    queryFn: () => fetchStudentDashboardData(studentId!),
    enabled: !!studentId,
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
}

// Re-compute stats when semester filter changes — same pattern as web
export function useFilteredDashboard(studentId?: string, activeSemester?: string) {
  const { data, isLoading, isError, refetch } = useStudentDashboard(studentId);

  const filteredEvals = useMemo(() => {
    if (!data) return [];
    if (!activeSemester || activeSemester === "ALL") return data.enrichedEvals;
    return data.enrichedEvals.filter((e) => e.academicSemester === activeSemester);
  }, [data, activeSemester]);

  const overviewStats = useMemo(() => computeOverviewStats(filteredEvals), [filteredEvals]);
  const radarData = useMemo(() => computeRadarData(filteredEvals), [filteredEvals]);
  const progressData = useMemo(() => computeProgressData(filteredEvals), [filteredEvals]);
  const specialtyData = useMemo(() => computeSpecialtyData(filteredEvals), [filteredEvals]);
  const comparisonData = useMemo(
    () => data ? computeClassComparison(filteredEvals, data.classAverages) : [],
    [filteredEvals, data]
  );
  const periodStats = useMemo(() => computePeriodStats(filteredEvals), [filteredEvals]);

  return {
    isLoading,
    isError,
    refetch,
    availableSemesters: data?.availableSemesters ?? [],
    hasEvaluations: filteredEvals.length > 0,
    overviewStats,
    radarData,
    progressData,
    specialtyData,
    comparisonData,
    periodStats,
  };
}
