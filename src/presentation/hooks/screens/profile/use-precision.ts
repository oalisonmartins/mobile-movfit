import { router, useLocalSearchParams } from "expo-router"
import type { WeightChangePace } from "@/application/adapters/profile"
import { WEEKLY_WEIGHT_CHANGE_RATE } from "@/application/adapters/progress"
import { formatWeight } from "@/application/helpers/units/format-weight"
import { useGetMacroTarget } from "@/application/hooks/data/macro-target/use-get-macro-target"
import { useGetHealthProfile } from "@/application/hooks/data/profile/use-get-health-profile"
import { useGetProfile } from "@/application/hooks/data/profile/use-get-profile"
import { useGetMe } from "@/application/hooks/data/user/use-get-me"
import { useGetWorkoutPreference } from "@/application/hooks/data/workout/use-get-workout-preference"
import { CONFIDENCE_LEVEL_LABELS } from "@/presentation/constants/labels"
import { MISSING_DATA_FIELD } from "@/presentation/constants/precision"
import { MACRO_TARGET_COPY } from "@/presentation/copies/screens/macro-target"
import { PRECISION_COPY } from "@/presentation/copies/screens/precision"
import { buildChoiceOptions } from "@/presentation/helpers/build-choice-options"
import { buildPrecisionRows } from "@/presentation/helpers/build-precision-rows"
import { useClimateAdjustment } from "@/presentation/hooks/use-climate-adjustment"
import { useStepAdjustment } from "@/presentation/hooks/use-step-adjustment"
import { usePrecisionEditor } from "./use-precision-editor"

export type UsePrecisionReturn = ReturnType<typeof usePrecision>

export function usePrecision() {
  const { field: requestedField } = useLocalSearchParams<{ field?: string }>()
  const { data: me } = useGetMe()
  const profile = useGetProfile(me.id)
  const workoutPreference = useGetWorkoutPreference()
  const healthProfile = useGetHealthProfile()
  const macroTarget = useGetMacroTarget()
  const climate = useClimateAdjustment()
  const steps = useStepAdjustment()

  const profileData = profile.data
  const preferenceData = workoutPreference.data
  const unitSystem = profileData?.unitSystem ?? "METRIC"
  const paceRates = profileData
    ? WEEKLY_WEIGHT_CHANGE_RATE[profileData.goal]
    : undefined
  const hasPace = paceRates !== undefined

  function describeWeeklyChange(pace: WeightChangePace) {
    if (!paceRates || !profileData) {
      return ""
    }

    return formatWeight(
      Math.abs(profileData.currentWeight * paceRates[pace]),
      unitSystem,
    )
  }

  const pace = profileData?.weightChangePace ?? null
  const sweatLevel = profileData?.sweatLevel ?? null
  const trainingStyle = preferenceData?.trainingStyle ?? null
  const bodyFatPercentage = profileData?.bodyFatPercentage ?? null
  const targetDate = profileData?.targetDate ?? null
  const weeklyCardioMinutes = preferenceData?.weeklyCardioMinutes ?? null

  const confidenceLevel = macroTarget.data?.confidence.level ?? "LOW"
  const missingFields = (macroTarget.data?.confidence.missingData ?? []).map(
    missingData => {
      return MISSING_DATA_FIELD[missingData]
    },
  )

  const values = { bodyFatPercentage, targetDate, weeklyCardioMinutes }
  const choices = { pace, sweatLevel, trainingStyle, describeWeeklyChange }
  const editor = usePrecisionEditor({
    ...values,
    requestedField,
    ready: Boolean(profileData && preferenceData),
    hasPace,
  })
  const rows = buildPrecisionRows({
    ...values,
    ...choices,
    hasPace,
    missingFields,
    openField: editor.openField,
  })
  const choice = buildChoiceOptions(editor.choiceField, choices)
  const choiceCopy = editor.choiceField
    ? PRECISION_COPY.fields[editor.choiceField]
    : null

  return {
    onBack: router.back,
    isLoading: profile.isPending || workoutPreference.isPending,
    errorMessage:
      profile.error?.message ?? workoutPreference.error?.message ?? null,
    onRetry: () => {
      void profile.refetch()
      void workoutPreference.refetch()
      void healthProfile.refetch()
    },
    level: {
      tone: confidenceLevel,
      label: MACRO_TARGET_COPY.precision.describeLevel(
        CONFIDENCE_LEVEL_LABELS[confidenceLevel],
      ),
    },
    ...rows,
    climate,
    steps,
    health: {
      value: healthProfile.data
        ? PRECISION_COPY.health.informed
        : PRECISION_COPY.notInformed,
      onPress: () => {
        router.push("/profile/health")
      },
    },
    choiceSheet: {
      isVisible: editor.choiceField !== null,
      title: choiceCopy?.label ?? "",
      description: choiceCopy?.sheetDescription ?? "",
      ...choice,
      isSaving: editor.isSaving,
      onSelect: editor.selectChoice,
      onClose: editor.close,
    },
    valueSheet: editor.valueSheet,
  }
}
