import { api } from "@/lib/api";
import {
  ApiListResponse,
  ApiResponse,
  CreateEvaluationPayload,
  Evaluation,
  EvaluationListItem,
  UpdateEvaluationPayload,
} from "@/types";

export const evaluationService = {
  // GET /api/v1/evaluations — returns flat list (all evaluations, admin/professor)
  findAll: async (): Promise<EvaluationListItem[]> => {
    const { data } = await api.get<ApiListResponse<EvaluationListItem>>(
      "/api/v1/evaluations"
    );
    return data.data;
  },

  // GET /api/v1/evaluations?studentId=:uuid
  // Backend only accepts studentId as query param (no semester filter on this endpoint)
  findByStudent: async (studentId: string): Promise<EvaluationListItem[]> => {
    const { data } = await api.get<ApiListResponse<EvaluationListItem>>(
      "/api/v1/evaluations",
      { params: { studentId } }
    );
    return data.data;
  },

  // GET /api/v1/evaluations/:id
  findById: async (id: number): Promise<Evaluation> => {
    const { data } = await api.get<ApiResponse<Evaluation>>(
      `/api/v1/evaluations/${id}`
    );
    return data.data;
  },

  // POST /api/v1/evaluations — returns 201 with message
  create: async (payload: CreateEvaluationPayload): Promise<void> => {
    await api.post("/api/v1/evaluations", payload);
  },

  // PUT /api/v1/evaluations/:id
  update: async (
    id: number,
    payload: UpdateEvaluationPayload
  ): Promise<void> => {
    await api.put(`/api/v1/evaluations/${id}`, payload);
  },

  // DELETE /api/v1/evaluations/:id — returns 204
  remove: async (id: number): Promise<void> => {
    await api.delete(`/api/v1/evaluations/${id}`);
  },
};
