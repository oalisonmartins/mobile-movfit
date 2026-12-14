import { router } from "expo-router"
import { useUnistyles } from "react-native-unistyles"
import { IS_WORKOUT_PREFERENCE_UPDATE_ENABLED } from "@/constants/features"
import {
  ACTIVITY_LEVEL_LABELS,
  CONFIDENCE_LEVEL_LABELS,
  DIET_TYPE_LABELS,
  EXPERIENCE_LEVEL_LABELS,
  GOAL_LABELS,
  MUSCLE_LABELS,
  SESSIONS_DURATION_LABELS,
} from "@/constants/labels"
import type { PreferenceSection } from "@/constants/preferences"
import { PREFERENCES_COPY } from "@/presentation/copies/screens/preferences"
import { useDietPreference } from "@/presentation/hooks/data/diet/use-diet-preference"
import { useHydrationProgress } from "@/presentation/hooks/data/hydration/use-hydration-progress"
import { useMacroTarget } from "@/presentation/hooks/data/macro-target/use-macro-target"
import { useNutritionProgress } from "@/presentation/hooks/data/nutrition/use-nutrition-progress"
import { useProfile } from "@/presentation/hooks/data/profile/use-profile"
import { useMe } from "@/presentation/hooks/data/user/use-me"
import { useWorkoutPreference } from "@/presentation/hooks/data/workout/use-workout-preference"
import { useUnitSystem } from "@/presentation/hooks/use-unit-system"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { toApiDate } from "@/utils/dates/to-api-date"
import { formatDecimal } from "@/utils/numbers/format-decimal"
import { formatNumber } from "@/utils/numbers/format-number"
import { pickProgress } from "@/utils/nutrition/pick-progress"
import { formatVolume } from "@/utils/units/format-volume"

const SEPARATOR = " · "

const onOpenSection = (section: PreferenceSection) =>
  router.push({
    pathname: "/profile/preferences/[section]",
    params: { section },
  })

const usePreferencesOverview = () => {
  const {
    theme: { colors },
  } = useUnistyles()
  const today = toApiDate(nowInTimezone())
  const { data: me } = useMe()
  const profile = useProfile(me.id)
  const dietPreference = useDietPreference()
  const workoutPreference = useWorkoutPreference()
  const nutritionProgress = useNutritionProgress(today)
  const hydrationProgress = useHydrationProgress(today)
  const macroTarget = useMacroTarget()
  const { unitSystem, units } = useUnitSystem()
  const macroColors = colors.progress.macros

  const describeTarget = (
    key: "calories" | "proteins" | "carbohydrates" | "fats",
  ) => formatNumber(pickProgress(nutritionProgress.data, key)?.target ?? 0)

  const describeBody = () => {
    if (!profile.data) return ""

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
      .filter(part => part !== null)
      .join(SEPARATOR)
  }

  const describeDiet = () => {
    if (!dietPreference.data) return ""

    const { dietType, mealsPerDay, restrictions } = dietPreference.data

    return [
      DIET_TYPE_LABELS[dietType],
      PREFERENCES_COPY.describeMeals(mealsPerDay),
      restrictions.length
        ? restrictions.join(", ")
        : PREFERENCES_COPY.noRestrictions,
    ].join(SEPARATOR)
  }

  const describeWorkout = () => {
    if (!workoutPreference.data) return ""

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
      ...emphasizedMuscles.map(muscle => MUSCLE_LABELS[muscle].toLowerCase()),
    ].join(SEPARATOR)
  }

  const describeTargetPrecision = () => {
    const confidence = macroTarget.data?.confidence

    if (!confidence) return PREFERENCES_COPY.target.description

    return PREFERENCES_COPY.describeTargetPrecision(
      CONFIDENCE_LEVEL_LABELS[confidence.level],
      confidence.missingData.filter(item => item !== "EVOLUTION_CALIBRATION")
        .length,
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
    onOpenTarget: () => router.push("/profile/target"),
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

export type PreferencesOverviewState = ReturnType<typeof usePreferencesOverview>

export default usePreferencesOverview
