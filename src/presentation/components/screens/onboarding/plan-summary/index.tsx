import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { pickProgress } from "@/application/adapters/nutrition"
import { DEFAULT_UNIT_SYSTEM, UNIT_LABELS } from "@/application/adapters/units"
import { nowInTimezone } from "@/application/helpers/dates/now-in-timezone"
import { toApiDate } from "@/application/helpers/dates/to-api-date"
import { splitHydrationTarget } from "@/application/helpers/hydration/split-hydration-target"
import { formatNumber } from "@/application/helpers/numbers/format-number"
import { useGetHydrationProgress } from "@/application/hooks/data/hydration/use-get-hydration-progress"
import { useGetNutritionProgress } from "@/application/hooks/data/nutrition/use-get-nutrition-progress"
import { MacroSplitBar } from "@/presentation/components/macro-split-bar"
import {
  MACRO_BAR_HEIGHT,
  SYMBOL_HEIGHT,
} from "@/presentation/constants/onboarding/plan-summary"
import {
  describeWorkoutsPerWeek,
  ONBOARDING_SUMMARY_COPY,
} from "@/presentation/copies/screens/onboarding"
import type { DraftOnboardingSchema } from "@/presentation/types/schemas/onboarding"
import { BrandMark } from "@/shared/components/brand-mark"
import { ErrorState, Skeleton } from "@/shared/components/feedback"
import { Text } from "@/shared/components/text"
import { radii, sizes, spacing } from "@/shared/theme"
import { MacroLegend } from "./macro-legend"
import { SummaryRow } from "./summary-row"
import { ValueWithUnit } from "./value-with-unit"
import { WeekLetters } from "./week-letters"

interface PlanSummaryProps {
  draft: DraftOnboardingSchema
}

export function PlanSummary({ draft }: PlanSummaryProps) {
  const {
    theme: { gradients },
  } = useUnistyles()
  const today = toApiDate(nowInTimezone())
  const nutrition = useGetNutritionProgress(today)
  const hydration = useGetHydrationProgress(today)

  const { profile, workoutPreference } = draft
  const unitSystem = profile.unitSystem ?? DEFAULT_UNIT_SYSTEM
  const weightUnit = UNIT_LABELS[unitSystem].weight
  function readTarget(key: "calories" | "proteins" | "carbohydrates" | "fats") {
    return pickProgress(nutrition.data, key)?.target ?? 0
  }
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

const styles = StyleSheet.create(theme => {
  return {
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
  }
})
