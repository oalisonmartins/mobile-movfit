import { CircleCheck } from "lucide-react-native"
import { View } from "react-native"

import { pickProgress, useNutritionProgress } from "@/api/goals"
import { useHydrationProgress } from "@/api/water"
import { ErrorState, Skeleton } from "@/components/Feedback"
import { Panel } from "@/components/Layout"
import { Text } from "@/components/Text"
import { formatNumber, todayApiDay } from "@/lib/format"
import { useTheme } from "@/theme/ThemeProvider"

/** Passo "Pronto": metas calculadas pela API */
export function ReadyStep() {
  const { colors, spacing, radii, sizes } = useTheme()
  const today = todayApiDay()
  const nutrition = useNutritionProgress(today)
  const water = useHydrationProgress(today)
  const r = colors.onboarding.readyIcon
  const m = colors.progress.macros

  if (nutrition.isError || water.isError) {
    return (
      <ErrorState
        message="Não conseguimos carregar suas metas agora."
        onRetry={() => {
          nutrition.refetch()
          water.refetch()
        }}
      />
    )
  }

  const kcal = pickProgress(nutrition.data, "calories")?.target
  const macros = [
    { label: "Proteína", value: pickProgress(nutrition.data, "proteins")?.target, unit: "g", color: m.protein },
    { label: "Carboidratos", value: pickProgress(nutrition.data, "carbohydrates")?.target, unit: "g", color: m.carbs },
    { label: "Gordura", value: pickProgress(nutrition.data, "fats")?.target, unit: "g", color: m.fat },
    { label: "Água", value: water.data?.targetConsumptionInMl, unit: "ml", color: colors.water.ring },
  ]
  const loading = nutrition.isPending || water.isPending

  return (
    <View style={{ gap: spacing[4] }}>
      <View
        style={{
          width: 64,
          height: 64,
          borderRadius: radii.xl,
          backgroundColor: r.background,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <CircleCheck size={sizes.icon.xl + 8} color={r.icon} />
      </View>
      <Panel>
        <View style={{ flexDirection: "row", alignItems: "baseline", gap: spacing[2] }}>
          {loading ? (
            <Skeleton width={140} height={48} />
          ) : (
            <Text variant="display">{kcal !== undefined ? formatNumber(kcal) : "—"}</Text>
          )}
          <Text variant="bodyStrong" tone="muted">
            kcal por dia
          </Text>
        </View>
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing[2.5] }}>
          {macros.map(item => (
            <View
              key={item.label}
              style={{
                width: "48%",
                padding: spacing[3],
                borderRadius: radii.lg,
                backgroundColor: colors.surface.subtle,
                gap: spacing[1],
              }}
            >
              <View style={{ flexDirection: "row", alignItems: "center", gap: spacing[1.5] }}>
                <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: item.color }} />
                <Text variant="captionStrong" tone="muted">
                  {item.label}
                </Text>
              </View>
              {loading ? (
                <Skeleton width={70} height={24} />
              ) : (
                <Text variant="value">
                  {item.value !== undefined ? formatNumber(item.value) : "—"}
                  <Text variant="sm" tone="muted">
                    {" "}
                    {item.unit}
                  </Text>
                </Text>
              )}
            </View>
          ))}
        </View>
      </Panel>
    </View>
  )
}
