import { CalendarDays, CircleCheck, Salad, Target } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { ErrorState, Skeleton } from "@/components/common/Feedback"
import { Settings } from "@/components/common/Settings"
import { DIET_TYPE_LABELS, GOAL_LABELS } from "@/constants/labels"
import { DEFAULT_UNIT_SYSTEM, UNIT_LABELS } from "@/constants/units"
import { ONBOARDING_SUMMARY_COPY } from "@/copies/screens/onboarding"
import { useHydrationProgress } from "@/hooks/queries/hydration/use-hydration-progress"
import { useNutritionProgress } from "@/hooks/queries/nutrition/use-nutrition-progress"
import { OnboardingSchemaDraft } from "@/schemas/onboarding"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { toApiDate } from "@/utils/dates/to-api-date"
import { formatNumber } from "@/utils/numbers/format-number"
import { pickProgress } from "@/utils/nutrition/pick-progress"
import { Header } from "./Header"

type Props = {
  draft: OnboardingSchemaDraft
}

type NutritionKey = "calories" | "proteins" | "carbohydrates" | "fats"

export const Ready = ({ draft }: Props) => {
  const {
    theme: { colors, radii, sizes, spacing },
  } = useUnistyles()

  const today = toApiDate(nowInTimezone())
  const nutrition = useNutritionProgress(today)
  const water = useHydrationProgress(today)

  const { profile, dietPreference, workoutPreference } = draft
  const macroColors = colors.progress.macros
  const isLoading = nutrition.isPending || water.isPending

  const describeTarget = (key: NutritionKey) => {
    const target = pickProgress(nutrition.data, key)?.target
    return target !== undefined ? formatNumber(target) : "—"
  }

  const waterTarget = water.data?.targetConsumption
  const waterUnit =
    UNIT_LABELS[
      water.data?.unitSystem ?? profile.unitSystem ?? DEFAULT_UNIT_SYSTEM
    ].volume

  return (
    <>
      <View style={{ gap: spacing[4] }}>
        <View
          style={[
            styles.icon,
            {
              width: sizes.emptyIcon.box,
              height: sizes.emptyIcon.box,
              borderRadius: radii.card,
              backgroundColor: colors.onboarding.readyIcon.background,
            },
          ]}
        >
          <CircleCheck
            size={sizes.emptyIcon.icon}
            color={colors.onboarding.readyIcon.icon}
          />
        </View>

        <Header copy={ONBOARDING_SUMMARY_COPY} />
      </View>

      {nutrition.isError || water.isError ? (
        <ErrorState
          message="Não conseguimos carregar suas metas agora."
          onRetry={() => {
            nutrition.refetch()
            water.refetch()
          }}
        />
      ) : (
        <Settings.Section title="Suas metas diárias" variant="form">
          {isLoading ? (
            <Skeleton height={sizes.skeleton.card} />
          ) : (
            <Settings.Stats
              items={[
                {
                  label: "Calorias",
                  value: describeTarget("calories"),
                  unit: "kcal por dia",
                  color: macroColors.calories,
                  isWide: true,
                },
                {
                  label: "Proteína",
                  value: describeTarget("proteins"),
                  unit: "g",
                  color: macroColors.protein,
                },
                {
                  label: "Carboidratos",
                  value: describeTarget("carbohydrates"),
                  unit: "g",
                  color: macroColors.carbs,
                },
                {
                  label: "Gordura",
                  value: describeTarget("fats"),
                  unit: "g",
                  color: macroColors.fat,
                },
                {
                  label: "Água",
                  value:
                    waterTarget !== undefined
                      ? formatNumber(waterTarget, 1)
                      : "—",
                  unit: waterUnit,
                  color: colors.water.ring,
                },
              ]}
            />
          )}
        </Settings.Section>
      )}

      <Settings.Section
        title="Seu plano"
        footer="Você pode ajustar tudo depois em Preferências."
      >
        <Settings.Row
          isFirst
          icon={Target}
          tone="brand"
          label="Objetivo"
          value={profile.goal ? GOAL_LABELS[profile.goal] : "—"}
        />
        <Settings.Row
          icon={CalendarDays}
          tone="success"
          label="Treino"
          value={`${workoutPreference.availableWeekDays.length} dias por semana`}
        />
        <Settings.Row
          icon={Salad}
          tone="info"
          label="Dieta"
          value={`${dietPreference.dietType ? DIET_TYPE_LABELS[dietPreference.dietType] : "—"} · ${dietPreference.mealsPerDay} refeições`}
        />
      </Settings.Section>
    </>
  )
}

const styles = StyleSheet.create({
  icon: {
    alignItems: "center",
    justifyContent: "center",
  },
})
