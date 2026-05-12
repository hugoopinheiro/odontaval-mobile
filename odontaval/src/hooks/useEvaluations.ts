import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { evaluationService } from "@/services/evaluationService";
import { CreateEvaluationPayload, Evaluation, EvaluationListItem } from "@/types";

export const evaluationKeys = {
  all: ["evaluations"] as const,
  list: (studentId?: string) =>
    ["evaluations", "list", studentId] as const,
  detail: (id: number) => ["evaluations", id] as const,
};

export function useEvaluations(studentId?: string) {
  return useQuery({
    queryKey: evaluationKeys.list(studentId),
    queryFn: () =>
      studentId
        ? evaluationService.findByStudent(studentId)
        : evaluationService.findAll(),
  });
}

export function useEvaluationDetail(id: number) {
  return useQuery({
    queryKey: evaluationKeys.detail(id),
    queryFn: () => evaluationService.findById(id),
    enabled: !!id,
  });
}

export function useCreateEvaluation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateEvaluationPayload) =>
      evaluationService.create(payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: evaluationKeys.all });
    },
  });
}
