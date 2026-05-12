import { useQuery } from "@tanstack/react-query";
import { dashboardService } from "@/services/dashboardService";

export const dashboardKeys = {
  stats: ["dashboard", "stats"] as const,
  semester: (semester?: string) => ["dashboard", "semester", semester] as const,
  classAverages: (excludeStudentId?: string) =>
    ["dashboard", "class-averages", excludeStudentId] as const,
};

export function useDashboardStats() {
  return useQuery({
    queryKey: dashboardKeys.stats,
    queryFn: () => dashboardService.getStats(),
    staleTime: 1000 * 60 * 5,
  });
}

export function useSemesterDashboard(semester?: string, studentId?: string) {
  return useQuery({
    queryKey: dashboardKeys.semester(semester),
    queryFn: () => dashboardService.getSemesterDashboard(semester, studentId),
    enabled: true,
    retry: false,
    staleTime: 1000 * 60 * 5,
  });
}

export function useClassAverages(excludeStudentId?: string) {
  return useQuery({
    queryKey: dashboardKeys.classAverages(excludeStudentId),
    queryFn: () => dashboardService.getClassAverages(excludeStudentId),
    staleTime: 1000 * 60 * 5,
  });
}
