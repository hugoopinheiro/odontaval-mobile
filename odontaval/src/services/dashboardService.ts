import { api } from "@/lib/api";
import {
  DashboardStatsResponseDTO,
  SemesterDashboardResponseDTO,
  ClassAveragesResponseDTO,
} from "@/types/dashboard";

export const dashboardService = {
  // GET /api/v1/dashboard/stats
  getStats: async (): Promise<DashboardStatsResponseDTO> => {
    const { data } = await api.get<{ data: DashboardStatsResponseDTO }>(
      "/api/v1/dashboard/stats"
    );
    return data.data;
  },

  // GET /api/v1/dashboard/semester?semester=2025.1
  getSemesterDashboard: async (semester?: string, studentId?: string) => {
  const params: Record<string, string> = {};
  if (semester) params.semester = semester;
  if (studentId) params.studentId = studentId;
  try {
    const response = await api.get("/api/v1/dashboard/semester", { params });
    return response.data.data;
  } catch (error: any) {
    console.log("=== DASHBOARD ERROR ===", error?.response?.status, error?.response?.data);
    throw error;
  }
},

  // GET /api/v1/dashboard/class-averages?excludeStudentId=uuid
  getClassAverages: async (
    excludeStudentId?: string
  ): Promise<ClassAveragesResponseDTO> => {
    const params = excludeStudentId ? { excludeStudentId } : {};
    const { data } = await api.get<{ data: ClassAveragesResponseDTO }>(
      "/api/v1/dashboard/class-averages",
      { params }
    );
    return data.data;
  },
};
