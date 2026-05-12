import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { AppHeader } from "@/components/AppHeader";
import { SummaryCard } from "@/components/SummaryCard";
import { ChartCard } from "@/components/ChartCard";
import { LineChartSVG } from "@/components/charts/LineChartSVG";
import { BarChartSVG } from "@/components/charts/BarChartSVG";
import { RadarChartSVG } from "@/components/charts/RadarChartSVG";
import { useAuthStore } from "@/store/authStore";
import { useFilteredDashboard } from "@/hooks/useStudentDashboard";

// ─── Constants ────────────────────────────────────────────────────────────────
const SCREEN_W = Dimensions.get("window").width;
const H_PAD = 16;
const CHART_W = SCREEN_W - H_PAD * 2 - 32;
const HALF_W = (SCREEN_W - H_PAD * 2 - 12) / 2 - 24;
const SEMESTER_ALL = "ALL";

// ─── Helpers ─────────────────────────────────────────────────────────────────
function getGradeColor(v: number) {
  if (v >= 9) return "#16A34A";
  if (v >= 7) return "#2563EB";
  if (v >= 5) return "#D97706";
  return "#DC2626";
}

function getTrendIcon(trend: "up" | "stable" | "down") {
  if (trend === "up") return "trending-up";
  if (trend === "down") return "trending-down";
  return "remove-outline";
}

function getTrendColor(trend: "up" | "stable" | "down") {
  if (trend === "up") return "#16A34A";
  if (trend === "down") return "#DC2626";
  return "#6B7280";
}

// ─── Sub-components ───────────────────────────────────────────────────────────
function ChartLoading() {
  return (
    <View style={{ height: 160, alignItems: "center", justifyContent: "center", gap: 8 }}>
      <ActivityIndicator size="small" color="#7C3AED" />
      <Text style={{ color: "#9CA3AF", fontSize: 12 }}>Carregando...</Text>
    </View>
  );
}

function EmptyChart({ message = "Nenhum dado disponível" }: { message?: string }) {
  return (
    <View style={{ height: 140, alignItems: "center", justifyContent: "center", gap: 8 }}>
      <Ionicons name="bar-chart-outline" size={32} color="#E5E7EB" />
      <Text style={{ color: "#9CA3AF", fontSize: 13 }}>{message}</Text>
    </View>
  );
}

function LegendItem({ color, label }: { color: string; label: string }) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
      <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: color }} />
      <Text style={{ color: "#6B7280", fontSize: 11 }}>{label}</Text>
    </View>
  );
}

// ─── Screen ───────────────────────────────────────────────────────────────────
export default function RelatoriosScreen() {
  const user = useAuthStore((s) => s.user);
  const [activeSemester, setActiveSemester] = useState<string>(SEMESTER_ALL);

  // studentId only for STUDENT role — professors see all
  const studentId = user?.roles.some((r) => r.name === "STUDENT")
    ? user.id
    : undefined;

  const {
    isLoading,
    isError,
    refetch,
    availableSemesters,
    hasEvaluations,
    overviewStats,
    radarData,
    progressData,
    specialtyData,
    comparisonData,
    periodStats,
  } = useFilteredDashboard(studentId, activeSemester);

  // ── Chart datasets ────────────────────────────────────────────────────────

  // Line chart — progress over time
  const progressDataset: { label: string; value: number }[] = progressData.map((d) => ({
    label: d.date,
    value: d.grade,
  }));

  // Comparison line chart — student vs turma
  const comparisonStudentDataset: { label: string; value: number }[] = comparisonData.map(
    (d) => ({ label: d.label, value: d.student })
  );
  const comparisonTurmaDataset: { label: string; value: number }[] = comparisonData.map(
    (d) => ({ label: d.label, value: d.turma })
  );

  // Bar chart — specialty
  const barData = specialtyData.map((d) => ({
    label: d.specialty,
    value: d.avg,
    color: "#7C3AED",
  }));

  return (
    <View style={{ flex: 1, backgroundColor: "#F9FAFB" }}>
      <AppHeader />

      <ScrollView
        contentContainerStyle={{ padding: H_PAD, paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Title ──────────────────────────────────────────────────────── */}
        <Text style={{ fontSize: 20, fontWeight: "700", color: "#1F2937", marginBottom: 16 }}>
          Meu Desempenho
        </Text>

        {/* ── Semester selector ───────────────────────────────────────────── */}
        {availableSemesters.length > 0 && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={{ marginBottom: 16 }}
            contentContainerStyle={{ gap: 8 }}
          >
            {/* "All" option */}
            <TouchableOpacity
              onPress={() => setActiveSemester(SEMESTER_ALL)}
              style={{
                paddingHorizontal: 14,
                paddingVertical: 8,
                borderRadius: 12,
                borderWidth: 1,
                backgroundColor: activeSemester === SEMESTER_ALL ? "#7C3AED" : "white",
                borderColor: activeSemester === SEMESTER_ALL ? "#7C3AED" : "#E5E7EB",
              }}
            >
              <Text style={{
                fontSize: 12,
                fontWeight: "600",
                color: activeSemester === SEMESTER_ALL ? "white" : "#6B7280",
              }}>
                Todos
              </Text>
            </TouchableOpacity>

            {availableSemesters.map((s) => (
              <TouchableOpacity
                key={s}
                onPress={() => setActiveSemester(s)}
                style={{
                  paddingHorizontal: 14,
                  paddingVertical: 8,
                  borderRadius: 12,
                  borderWidth: 1,
                  backgroundColor: activeSemester === s ? "#7C3AED" : "white",
                  borderColor: activeSemester === s ? "#7C3AED" : "#E5E7EB",
                }}
              >
                <Text style={{
                  fontSize: 12,
                  fontWeight: "600",
                  color: activeSemester === s ? "white" : "#6B7280",
                }}>
                  {s}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}

        {/* ── Loading / Error states ───────────────────────────────────────── */}
        {isLoading ? (
          <View style={{ flex: 1, alignItems: "center", justifyContent: "center", paddingTop: 60 }}>
            <ActivityIndicator size="large" color="#7C3AED" />
            <Text style={{ color: "#9CA3AF", marginTop: 12 }}>Carregando dashboard...</Text>
          </View>
        ) : isError ? (
          <View style={{ alignItems: "center", paddingTop: 60, gap: 12 }}>
            <Ionicons name="alert-circle-outline" size={48} color="#F87171" />
            <Text style={{ color: "#374151", fontSize: 16, fontWeight: "600" }}>
              Erro ao carregar dados
            </Text>
            <TouchableOpacity
              onPress={refetch}
              style={{
                backgroundColor: "#7C3AED",
                paddingHorizontal: 20,
                paddingVertical: 10,
                borderRadius: 10,
              }}
            >
              <Text style={{ color: "white", fontWeight: "600" }}>Tentar novamente</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            {/* ── KPI Summary cards ─────────────────────────────────────── */}
            <View style={{ flexDirection: "row", gap: 10, marginBottom: 16 }}>
              <SummaryCard
                label="Média Geral"
                value={hasEvaluations ? overviewStats.avgGrade.toFixed(1) : "—"}
                sublabel={hasEvaluations ? (
                  overviewStats.avgGrade >= 9 ? "Excelente" :
                  overviewStats.avgGrade >= 7 ? "Bom" :
                  overviewStats.avgGrade >= 5 ? "Regular" : "Insuficiente"
                ) : "Sem dados"}
                icon="star-outline"
                iconColor="#7C3AED"
                iconBg="#F5F0FF"
                valueColor="#7C3AED"
              />
              <SummaryCard
                label="Avaliações"
                value={overviewStats.totalEvaluations || "—"}
                sublabel="Realizadas"
                icon="clipboard-outline"
                iconColor="#2563EB"
                iconBg="#EFF6FF"
                valueColor="#2563EB"
              />
              <SummaryCard
                label="Melhor"
                value={hasEvaluations ? overviewStats.bestCriterion.label.slice(0, 6) : "—"}
                sublabel={hasEvaluations ? `${(10 + overviewStats.bestCriterion.value).toFixed(1)}` : "—"}
                icon="trophy-outline"
                iconColor="#16A34A"
                iconBg="#F0FDF4"
                valueColor="#16A34A"
              />
              <SummaryCard
                label="Tendência"
                value={overviewStats.trendDelta > 0 ? `+${overviewStats.trendDelta}` : "—"}
                sublabel={overviewStats.trend === "up" ? "Subindo" : overviewStats.trend === "down" ? "Caindo" : "Estável"}
                icon={getTrendIcon(overviewStats.trend) as any}
                iconColor={getTrendColor(overviewStats.trend)}
                iconBg={overviewStats.trend === "up" ? "#F0FDF4" : overviewStats.trend === "down" ? "#FEF2F2" : "#F9FAFB"}
                valueColor={getTrendColor(overviewStats.trend)}
              />
            </View>

            {/* ── Period breakdown ──────────────────────────────────────── */}
            {periodStats.length > 0 && (
              <ChartCard title="Resumo por Período">
                <View style={{ flexDirection: "row", gap: 8 }}>
                  {periodStats.map((p) => (
                    <View
                      key={p.period}
                      style={{
                        flex: 1,
                        backgroundColor: "#F5F0FF",
                        borderRadius: 12,
                        padding: 12,
                        alignItems: "center",
                      }}
                    >
                      <Text style={{ color: "#7C3AED", fontWeight: "700", fontSize: 13 }}>
                        {p.period}
                      </Text>
                      <Text style={{
                        color: getGradeColor(p.avgGrade),
                        fontWeight: "800",
                        fontSize: 22,
                        marginTop: 4,
                      }}>
                        {p.avgGrade.toFixed(1)}
                      </Text>
                      <Text style={{ color: "#9CA3AF", fontSize: 10, marginTop: 2 }}>
                        {p.count} aval.
                      </Text>
                      <View style={{ flexDirection: "row", gap: 4, marginTop: 4 }}>
                        <Text style={{ color: "#16A34A", fontSize: 10 }}>↑{p.max.toFixed(1)}</Text>
                        <Text style={{ color: "#DC2626", fontSize: 10 }}>↓{p.min.toFixed(1)}</Text>
                      </View>
                    </View>
                  ))}
                </View>
              </ChartCard>
            )}

            {!hasEvaluations ? (
              <View
                style={{
                  backgroundColor: "white",
                  borderRadius: 16,
                  padding: 40,
                  alignItems: "center",
                  gap: 12,
                }}
              >
                <Ionicons name="clipboard-outline" size={48} color="#E5E7EB" />
                <Text style={{ color: "#374151", fontWeight: "600", fontSize: 15 }}>
                  Nenhuma avaliação encontrada
                </Text>
                <Text style={{ color: "#9CA3AF", fontSize: 13, textAlign: "center" }}>
                  {activeSemester === SEMESTER_ALL
                    ? "Não há avaliações registradas."
                    : `Nenhuma avaliação em ${activeSemester}.`}
                </Text>
              </View>
            ) : (
              <>
                {/* ── Line chart: Evolução das notas ────────────────────── */}
                <ChartCard title="Evolução das Avaliações">
                  {progressDataset.length < 2 ? (
                    <EmptyChart message="Mínimo 2 avaliações para exibir gráfico" />
                  ) : (
                    <>
                      <LineChartSVG
                        datasets={[{ data: progressDataset, color: "#7C3AED", label: "Nota" }]}
                        width={CHART_W}
                        height={190}
                      />
                      <View style={{ flexDirection: "row", justifyContent: "center", marginTop: 4 }}>
                        <LegendItem color="#7C3AED" label="Nota por avaliação" />
                      </View>
                    </>
                  )}
                </ChartCard>

                {/* ── Radar + Bar ───────────────────────────────────────── */}
                <View style={{ flexDirection: "row", gap: 12, marginBottom: 16 }}>
                  {/* Radar */}
                  <View style={{
                    flex: 1, backgroundColor: "white", borderRadius: 16, padding: 12,
                    elevation: 2, shadowColor: "#000", shadowOpacity: 0.06,
                    shadowRadius: 6, shadowOffset: { width: 0, height: 1 },
                  }}>
                    <Text style={{ fontWeight: "700", fontSize: 13, color: "#1F2937", marginBottom: 8 }}>
                      {"Desempenho\npor Critério"}
                    </Text>
                    {radarData.length === 0 ? (
                      <EmptyChart message="Sem dados" />
                    ) : (
                      <RadarChartSVG
                        data={radarData}
                        size={HALF_W + 24}
                        color="#7C3AED"
                      />
                    )}
                  </View>

                  {/* Bar */}
                  <View style={{
                    flex: 1, backgroundColor: "white", borderRadius: 16, padding: 12,
                    elevation: 2, shadowColor: "#000", shadowOpacity: 0.06,
                    shadowRadius: 6, shadowOffset: { width: 0, height: 1 },
                  }}>
                    <Text style={{ fontWeight: "700", fontSize: 13, color: "#1F2937", marginBottom: 8 }}>
                      {"Média por\nEspecialidade"}
                    </Text>
                    {barData.length === 0 ? (
                      <EmptyChart message="Sem dados" />
                    ) : (
                      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                        <BarChartSVG
                          data={barData}
                          width={Math.max(HALF_W + 24, barData.length * 56)}
                          height={190}
                          barColor="#7C3AED"
                        />
                      </ScrollView>
                    )}
                  </View>
                </View>

                {/* ── Comparativo com a turma ───────────────────────────── */}
                <ChartCard
                  title="Comparativo com a Turma"
                  rightElement={
                    <View style={{ flexDirection: "row", gap: 12 }}>
                      <LegendItem color="#7C3AED" label="Você" />
                      <LegendItem color="#9CA3AF" label="Turma" />
                    </View>
                  }
                >
                  {comparisonData.length === 0 ? (
                    <EmptyChart />
                  ) : (
                    <LineChartSVG
                      datasets={[
                        { data: comparisonStudentDataset, color: "#7C3AED", label: "Você" },
                        { data: comparisonTurmaDataset, color: "#9CA3AF", label: "Turma" },
                      ]}
                      width={CHART_W}
                      height={210}
                    />
                  )}
                </ChartCard>
              </>
            )}
          </>
        )}
      </ScrollView>
    </View>
  );
}
