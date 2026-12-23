import { router } from "expo-router"
import { useUnistyles } from "react-native-unistyles"
import { pickProgress } from "@/application/adapters/nutrition"
import { IS_WORKOUT_PREFERENCE_UPDATE_ENABLED } from "@/application/constants/features"
import { nowInTimezone } from "@/application/helpers/dates/now-in-timezone"
import { toApiDate } from "@/application/helpers/dates/to-api-date"
import { formatDecimal } from "@/application/helpers/numbers/format-decimal"
import { formatNumber } from "@/application/helpers/numbers/format-number"
import { formatVolume } from "@/application/helpers/units/format-volume"
import { useGetDietPreference } from "@/application/hooks/data/diet/use-get-diet-preference"
import { useGetHydrationProgress } from "@/application/hooks/data/hydration/use-get-hydration-progress"
import { useGetMacroTarget } from "@/application/hooks/data/macro-target/use-get-macro-target"
import { useGetNutritionProgress } from "@/application/hooks/data/nutrition/use-get-nutrition-progress"
import { useGetProfile } from "@/application/hooks/data/profile/use-get-profile"
import { useGetMe } from "@/application/hooks/data/user/use-get-me"
import { useGetWorkoutPreference } from "@/application/hooks/data/workout/use-get-workout-preference"
import { useUnitSystem } from "@/application/hooks/use-unit-system"
import {
  ACTIVITY_LEVEL_LABELS,
  CONFIDENCE_LEVEL_LABELS,
  DIET_TYPE_LABELS,
  EXPERIENCE_LEVEL_LABELS,
  GOAL_LABELS,
  MUSCLE_LABELS,
  SESSIONS_DURATION_LABELS,
} from "@/presentation/constants/labels"
import type { PreferenceSection } from "@/presentation/constants/preferences"
import { PREFERENCES_COPY } from "@/presentation/copies/screens/preferences"

const SEPARATOR = " · "

function onOpenSection(section: PreferenceSection) {
  router.push({
    pathname: "/profile/preferences/[section]",
    params: { section },
  })
}

export function usePreferencesOverview() {
  const {
    theme: { colors },
  } = useUnistyles()
  const today = toApiDate(nowInTimezone())
  const { data: me } = useGetMe()
  const profile = useGetProfile(me.id)
  const dietPreference = useGetDietPreference()
  const workoutPreference = useGetWorkoutPreference()
  const nutritionProgress = useGetNutritionProgress(today)
  const hydrationProgress = useGetHydrationProgress(today)
  const macroTarget = useGetMacroTarget()
  const { unitSystem, units } = useUnitSystem()
  const macroColors = colors.progress.macros

  function describeTarget(
    key: "calories" | "proteins" | "carbohydrates" | "fats",
  ) {
    return formatNumber(pickProgress(nutritionProgress.data, key)?.target ?? 0)
  }

  function describeBody() {
    if (!profile.data) {
      return ""
    }

    const { height, currentWeight, targetWeight, activityLevel } = profile.data

    return [
      `${formatNumber(height)} ${units.length}`,
      `${formatDecimal(currentWeight)} ${units.weight}`,
      targetWeight === null
        ? null
        : PREFERENCES_COPY.describeTarget(
            formatDecimal(targetWeight),
            units.weight,
          ),
      ACTIVITY_LEVEL_LABELS[activityLevel].toLowerCase(),
    ]
      .filter(part => {
        return part !== null
      })
      .join(SEPARATOR)
  }

  function describeDiet() {
    if (!dietPreference.data) {
      return ""
    }

    const { dietType, mealsPerDay, restrictions } = dietPreference.data

    return [
      DIET_TYPE_LABELS[dietType],
      PREFERENCES_COPY.describeMeals(mealsPerDay),
      restrictions.length
        ? restrictions.join(", ")
        : PREFERENCES_COPY.noRestrictions,
    ].join(SEPARATOR)
  }

  function describeWorkout() {
    if (!workoutPreference.data) {
      return ""
    }

    const {
      experienceLevel,
      availableDaysPerWeek,
      sessionsDuration,
      emphasizedMuscles,
    } = workoutPreference.data

    return [
      EXPERIENCE_LEVEL_LABELS[experienceLevel],
      PREFERENCES_COPY.describeDays(availableDaysPerWeek),
      SESSIONS_DURATION_LABELS[sessionsDuration].toLowerCase(),
      ...emphasizedMuscles.map(muscle => {
        return MUSCLE_LABELS[muscle].toLowerCase()
      }),
    ].join(SEPARATOR)
  }

  function describeTargetPrecision() {
    const confidence = macroTarget.data?.confidence

    if (!confidence) {
      return PREFERENCES_COPY.target.description
    }

    return PREFERENCES_COPY.describeTargetPrecision(
      CONFIDENCE_LEVEL_LABELS[confidence.level],
      confidence.missingData.filter(item => {
        return item !== "EVOLUTION_CALIBRATION"
      }).length,
    )
  }

  return {
    onBack: router.back,
    isLoading: profile.isPending || dietPreference.isPending,
    errorMessage:
      profile.error?.message ?? dietPreference.error?.message ?? null,
    onRetry: () => {
      profile.refetch()
      dietPreference.refetch()
      workoutPreference.refetch()
    },
    summary: {
      calories: describeTarget("calories"),
      caloriesUnit: PREFERENCES_COPY.caloriesUnit,
      hint: PREFERENCES_COPY.goalsHint,
      goals: [
        {
          key: "protein",
          value: `${describeTarget("proteins")} g`,
          label: PREFERENCES_COPY.goals.protein,
          color: macroColors.protein,
        },
        {
          key: "carbs",
          value: `${describeTarget("carbohydrates")} g`,
          label: PREFERENCES_COPY.goals.carbs,
          color: macroColors.carbs,
        },
        {
          key: "fat",
          value: `${describeTarget("fats")} g`,
          label: PREFERENCES_COPY.goals.fat,
          color: macroColors.fat,
        },
        {
          key: "hydration",
          value: formatVolume(
            hydrationProgress.data?.targetConsumption ?? 0,
            unitSystem,
          ),
          label: PREFERENCES_COPY.goals.hydration,
          color: colors.hydration.ring,
        },
      ],
    },
    rows: {
      objective: profile.data ? GOAL_LABELS[profile.data.goal] : "",
      body: describeBody(),
      diet: describeDiet(),
      workout: describeWorkout(),
      target: describeTargetPrecision(),
    },
    onOpenTarget: () => {
      router.push("/profile/target")
    },
    onOpenSection,
    onOpenWorkout: () => {
      if (IS_WORKOUT_PREFERENCE_UPDATE_ENABLED) {
        onOpenSection("workout")
        return
      }

      router.push("/workout/generate")
    },
  }
}

export type UsePreferencesOverviewReturn = ReturnType<
  typeof usePreferencesOverview
>
