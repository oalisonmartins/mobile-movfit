import { CircleCheck } from "lucide-react-native"
import { View } from "react-native"

import { ErrorState, Skeleton } from "@/components/Feedback"
import { Panel } from "@/components/Panel"
import { Text } from "@/components/Text"
import { useTheme } from "@/contexts/theme"
import { useHydrationProgress } from "@/hooks/queries/hydration/use-hydration-progress"
import { pickProgress, useNutritionProgress } from "@/hooks/queries/nutrition/use-nutrition-progress"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { toApiDate } from "@/utils/dates/to-api-date"
import { formatNumber } from "@/utils/numbers/format-number"

export const Ready = () => {
  const { colors, spacing, radii, sizes } = useTheme()

  const today = toApiDate(nowInTimezone())
  const nutrition = useNutritionProgress(today)
  const water = useHydrationProgress(today)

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
    {
      label: "Proteína",
      value: pickProgress(nutrition.data, "proteins")?.target,
      unit: "g",
      color: colors.progress.macros.protein,
    },
    {
      label: "Carboidratos",
      value: pickProgress(nutrition.data, "carbohydrates")?.target,
      unit: "g",
      color: colors.progress.macros.carbs,
    },
    {
      label: "Gordura",
      value: pickProgress(nutrition.data, "fats")?.target,
      unit: "g",
      color: colors.progress.macros.fat,
    },
    {
      label: "Água",
      value: water.data?.targetConsumptionInMl,
      unit: "ml",
      color: colors.water.ring,
    },
  ]
  const loading = nutrition.isPending || water.isPending

  return (
    <View style={{ gap: spacing[4] }}>
      <View
        style={{
          width: 64,
          height: 64,
          borderRadius: radii.card,
          backgroundColor: colors.onboarding.readyIcon.background,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <CircleCheck size={sizes.icon.xl + 8} color={colors.onboarding.readyIcon.icon} />
      </View>

      <Panel.Container>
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
                borderRadius: radii.field,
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
      </Panel.Container>
    </View>
  )
}
