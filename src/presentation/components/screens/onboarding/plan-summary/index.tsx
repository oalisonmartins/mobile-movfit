import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  MACRO_BAR_HEIGHT,
  SYMBOL_HEIGHT,
} from "@/constants/onboarding/plan-summary"
import { radii, sizes, spacing } from "@/constants/theme"
import { DEFAULT_UNIT_SYSTEM, UNIT_LABELS } from "@/constants/units"
import { BrandMark } from "@/presentation/components/shared/brand-mark"
import { ErrorState, Skeleton } from "@/presentation/components/shared/feedback"
import { MacroSplitBar } from "@/presentation/components/shared/macro-split-bar"
import { Text } from "@/presentation/components/shared/text"
import {
  describeWorkoutsPerWeek,
  ONBOARDING_SUMMARY_COPY,
} from "@/presentation/copies/screens/onboarding"
import { useHydrationProgress } from "@/presentation/hooks/data/hydration/use-hydration-progress"
import { useNutritionProgress } from "@/presentation/hooks/data/nutrition/use-nutrition-progress"
import type { OnboardingSchemaDraft } from "@/presentation/schemas/onboarding"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { toApiDate } from "@/utils/dates/to-api-date"
import { splitHydrationTarget } from "@/utils/hydration/split-hydration-target"
import { formatNumber } from "@/utils/numbers/format-number"
import { pickProgress } from "@/utils/nutrition/pick-progress"
import { MacroLegend } from "./macro-legend"
import { SummaryRow } from "./summary-row"
import { ValueWithUnit } from "./value-with-unit"
import { WeekLetters } from "./week-letters"

interface PlanSummaryProps {
  draft: OnboardingSchemaDraft
}

export const PlanSummary = ({ draft }: PlanSummaryProps) => {
  const {
    theme: { gradients },
  } = useUnistyles()
  const today = toApiDate(nowInTimezone())
  const nutrition = useNutritionProgress(today)
  const hydration = useHydrationProgress(today)

  const { profile, workoutPreference } = draft
  const unitSystem = profile.unitSystem ?? DEFAULT_UNIT_SYSTEM
  const weightUnit = UNIT_LABELS[unitSystem].weight
  const readTarget = (
    key: "calories" | "proteins" | "carbohydrates" | "fats",
  ) => pickProgress(nutrition.data, key)?.target ?? 0
  const macroGrams = {
    proteins: readTarget("proteins"),
    carbohydrates: readTarget("carbohydrates"),
    fats: readTarget("fats"),
  }
  const hydrationTarget = hydration.data
    ? splitHydrationTarget(
        hydration.data.targetConsumption,
        hydration.data.unitSystem,
        ONBOARDING_SUMMARY_COPY.liters,
      )
    : null
  const isLoading = nutrition.isPending || hydration.isPending
  const hasError = nutrition.isError || hydration.isError

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <BrandMark
          variant="symbol"
          height={SYMBOL_HEIGHT}
          gradient={gradients.wordmark}
        />

        <Text
          variant="pageTitle"
          accessibilityRole="header"
          style={styles.title}
        >
          {ONBOARDING_SUMMARY_COPY.title}
        </Text>

        <Text variant="bodyLg" tone="secondary">
          {ONBOARDING_SUMMARY_COPY.description}
        </Text>
      </View>

      {hasError && (
        <ErrorState
          message={ONBOARDING_SUMMARY_COPY.loadError}
          onRetry={() => {
            nutrition.refetch()
            hydration.refetch()
          }}
        />
      )}

      {isLoading && !hasError && <Skeleton height={sizes.skeleton.card} />}

      {!isLoading && !hasError && (
        <View style={styles.card}>
          <SummaryRow
            isFirst
            icon="utensils"
            tone="success"
            label={ONBOARDING_SUMMARY_COPY.calories}
            value={
              <ValueWithUnit
                value={formatNumber(readTarget("calories"))}
                unit={ONBOARDING_SUMMARY_COPY.caloriesUnit}
              />
            }
          >
            <MacroSplitBar macroGrams={macroGrams} height={MACRO_BAR_HEIGHT} />

            <MacroLegend macroGrams={macroGrams} />
          </SummaryRow>

          {!!hydrationTarget && (
            <SummaryRow
              icon="droplet"
              tone="info"
              label={ONBOARDING_SUMMARY_COPY.hydration}
              value={
                <ValueWithUnit
                  value={hydrationTarget.value}
                  unit={hydrationTarget.unit}
                />
              }
            />
          )}

          <SummaryRow
            icon="dumbbell"
            tone="brand"
            label={ONBOARDING_SUMMARY_COPY.workout}
            value={describeWorkoutsPerWeek(
              workoutPreference.availableWeekDays.length,
            )}
          >
            <WeekLetters
              workoutWeekDays={workoutPreference.availableWeekDays}
            />
          </SummaryRow>

          <SummaryRow
            icon="trend"
            tone="pink"
            label={ONBOARDING_SUMMARY_COPY.weight}
            value={
              <>
                <ValueWithUnit
                  value={profile.currentWeight ?? ""}
                  unit={weightUnit}
                />

                {!!profile.targetWeight && (
                  <>
                    <Text variant="panelTitle" tone="muted">
                      {" → "}
                    </Text>

                    <ValueWithUnit
                      value={profile.targetWeight}
                      unit={weightUnit}
                    />
                  </>
                )}
              </>
            }
          />
        </View>
      )}

      <Text variant="caption" tone="muted" style={styles.footer}>
        {ONBOARDING_SUMMARY_COPY.footer}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create(theme => ({
  container: {
    gap: spacing[4],
  },
  header: {
    gap: spacing[2],
    paddingHorizontal: spacing[1],
  },
  title: {
    paddingTop: spacing[2],
  },
  card: {
    paddingVertical: spacing[0.5],
    paddingHorizontal: spacing[4],
    borderRadius: radii["2xl"] + spacing[1],
    backgroundColor: theme.colors.surface.card,
  },
  footer: {
    paddingHorizontal: spacing[1],
  },
}))
