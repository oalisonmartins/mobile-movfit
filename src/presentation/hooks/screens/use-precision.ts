import { router, useLocalSearchParams } from "expo-router"
import { useEffect, useRef, useState } from "react"
import {
  CONFIDENCE_LEVEL_LABELS,
  SWEAT_LEVEL_DESCRIPTIONS,
  SWEAT_LEVEL_LABELS,
  TRAINING_STYLE_DESCRIPTIONS,
  TRAINING_STYLE_LABELS,
  WEIGHT_CHANGE_PACE_DESCRIPTIONS,
  WEIGHT_CHANGE_PACE_LABELS,
} from "@/constants/labels"
import {
  MISSING_DATA_FIELD,
  PRECISION_FIELDS,
  type PrecisionField,
} from "@/constants/precision"
import {
  BODY_FAT_PERCENTAGE_RANGE,
  TARGET_DATE_MAX_YEARS,
  WEEKLY_CARDIO_MINUTES_RANGE,
  WEEKLY_WEIGHT_CHANGE_RATE,
} from "@/constants/weight-change-pace"
import {
  SWEAT_LEVELS,
  type SweatLevel,
  WEIGHT_CHANGE_PACES,
  type WeightChangePace,
} from "@/domain/enums/profile"
import { TRAINING_STYLES, type TrainingStyle } from "@/domain/enums/workout"
import { ChoiceSheetOption } from "@/domain/types/precision"
import type { PrecisionProfileInput } from "@/domain/types/profile"
import { toast } from "@/infrastructure/lib/toast"
import { MACRO_TARGET_COPY } from "@/presentation/copies/screens/macro-target"
import { PRECISION_COPY } from "@/presentation/copies/screens/precision"
import { useMacroTarget } from "@/presentation/hooks/data/macro-target/use-macro-target"
import { useHealthProfile } from "@/presentation/hooks/data/profile/use-health-profile"
import { useProfile } from "@/presentation/hooks/data/profile/use-profile"
import { useUpdateProfile } from "@/presentation/hooks/data/profile/use-update-profile"
import { useMe } from "@/presentation/hooks/data/user/use-me"
import { useUpdateWorkoutPreference } from "@/presentation/hooks/data/workout/use-update-workout-preference"
import { useWorkoutPreference } from "@/presentation/hooks/data/workout/use-workout-preference"
import { useClimateAdjustment } from "@/presentation/hooks/use-climate-adjustment"
import { useStepAdjustment } from "@/presentation/hooks/use-step-adjustment"
import { formatCalendarDay } from "@/utils/dates/format-calendar-day"
import { isWithinNextYears } from "@/utils/dates/is-within-next-years"
import { parseInputDate } from "@/utils/dates/parse-input-date"
import { toInputDate } from "@/utils/dates/to-input-date"
import { maskInputDate } from "@/utils/masks/mask-input-date"
import { formatNumber } from "@/utils/numbers/format-number"
import { parseDecimal } from "@/utils/numbers/parse-decimal"
import { parseInteger } from "@/utils/numbers/parse-integer"
import { formatWeight } from "@/utils/units/format-weight"

type ChoiceField = "weightChangePace" | "sweatLevel" | "trainingStyle"
type ValueField = "bodyFatPercentage" | "targetDate" | "weeklyCardioMinutes"

const CHOICE_FIELDS: PrecisionField[] = [
  "weightChangePace",
  "sweatLevel",
  "trainingStyle",
]

const isPrecisionField = (value: unknown): value is PrecisionField =>
  PRECISION_FIELDS.some(field => field === value)

const isChoiceField = (field: PrecisionField): field is ChoiceField =>
  CHOICE_FIELDS.includes(field)

const isWeightChangePace = (value: string): value is WeightChangePace =>
  WEIGHT_CHANGE_PACES.some(pace => pace === value)

const isSweatLevel = (value: string): value is SweatLevel =>
  SWEAT_LEVELS.some(level => level === value)

const isTrainingStyle = (value: string): value is TrainingStyle =>
  TRAINING_STYLES.some(style => style === value)

const usePrecision = () => {
  const { field: requestedField } = useLocalSearchParams<{ field?: string }>()
  const { data: me } = useMe()
  const profile = useProfile(me.id)
  const workoutPreference = useWorkoutPreference()
  const healthProfile = useHealthProfile()
  const macroTarget = useMacroTarget()
  const climate = useClimateAdjustment()
  const steps = useStepAdjustment()
  const updateProfile = useUpdateProfile()
  const updateWorkoutPreference = useUpdateWorkoutPreference()
  const [editingField, setEditingField] = useState<PrecisionField | null>(null)
  const [inputValue, setInputValue] = useState("")
  const [inputError, setInputError] = useState<string | undefined>()
  const hasOpenedRequestedField = useRef(false)

  const profileData = profile.data
  const preferenceData = workoutPreference.data
  const unitSystem = profileData?.unitSystem ?? "METRIC"
  const paceRates = profileData
    ? WEEKLY_WEIGHT_CHANGE_RATE[profileData.goal]
    : undefined
  const hasPace = paceRates !== undefined
  const isSaving = updateProfile.isPending || updateWorkoutPreference.isPending

  const describeWeeklyChange = (pace: WeightChangePace) => {
    if (!paceRates || !profileData) return ""

    return formatWeight(
      Math.abs(profileData.currentWeight * paceRates[pace]),
      unitSystem,
    )
  }

  const toInputValue = (field: ValueField) => {
    if (field === "bodyFatPercentage") {
      const value = profileData?.bodyFatPercentage
      return value === null || value === undefined ? "" : String(value)
    }

    if (field === "targetDate") {
      const value = profileData?.targetDate
      return value ? toInputDate(value) : ""
    }

    const value = preferenceData?.weeklyCardioMinutes
    return value === null || value === undefined ? "" : String(value)
  }

  const openField = (field: PrecisionField) => {
    setInputError(undefined)
    if (!isChoiceField(field)) setInputValue(toInputValue(field))
    setEditingField(field)
  }

  useEffect(() => {
    if (hasOpenedRequestedField.current) return
    if (!profileData || !preferenceData) return

    hasOpenedRequestedField.current = true

    if (!isPrecisionField(requestedField)) return
    if (
      (requestedField === "weightChangePace" ||
        requestedField === "targetDate") &&
      !hasPace
    )
      return

    openField(requestedField)
  })

  const close = () => setEditingField(null)

  const callbacks = {
    onSuccess: () => {
      close()
      toast.success(PRECISION_COPY.saved)
    },
    onError: () => toast.error(PRECISION_COPY.saveError),
  }

  const saveProfile = (input: PrecisionProfileInput) =>
    updateProfile.mutate(input, callbacks)

  const saveWorkout = (
    input: Parameters<typeof updateWorkoutPreference.mutate>[0],
  ) => updateWorkoutPreference.mutate(input, callbacks)

  const selectChoice = (value: string | null) => {
    if (editingField === "weightChangePace") {
      saveProfile({
        weightChangePace:
          value !== null && isWeightChangePace(value) ? value : null,
      })
      return
    }

    if (editingField === "sweatLevel") {
      saveProfile({
        sweatLevel: value !== null && isSweatLevel(value) ? value : null,
      })
      return
    }

    if (editingField === "trainingStyle") {
      saveWorkout({
        trainingStyle: value !== null && isTrainingStyle(value) ? value : null,
      })
    }
  }

  const saveValue = () => {
    if (editingField === "bodyFatPercentage") {
      const value = parseDecimal(inputValue)

      if (
        Number.isNaN(value) ||
        value < BODY_FAT_PERCENTAGE_RANGE.min ||
        value > BODY_FAT_PERCENTAGE_RANGE.max
      ) {
        setInputError(PRECISION_COPY.fields.bodyFatPercentage.invalid)
        return
      }

      saveProfile({ bodyFatPercentage: value })
      return
    }

    if (editingField === "targetDate") {
      const value = parseInputDate(inputValue)

      if (!value || !isWithinNextYears(value, TARGET_DATE_MAX_YEARS)) {
        setInputError(PRECISION_COPY.fields.targetDate.invalid)
        return
      }

      saveProfile({ targetDate: value })
      return
    }

    if (editingField === "weeklyCardioMinutes") {
      const value = parseInteger(inputValue)

      if (
        Number.isNaN(value) ||
        value < WEEKLY_CARDIO_MINUTES_RANGE.min ||
        value > WEEKLY_CARDIO_MINUTES_RANGE.max
      ) {
        setInputError(PRECISION_COPY.fields.weeklyCardioMinutes.invalid)
        return
      }

      saveWorkout({ weeklyCardioMinutes: value })
    }
  }

  const clearValue = () => {
    if (editingField === "bodyFatPercentage")
      saveProfile({ bodyFatPercentage: null })
    if (editingField === "targetDate") saveProfile({ targetDate: null })
    if (editingField === "weeklyCardioMinutes")
      saveWorkout({ weeklyCardioMinutes: null })
  }

  const describeOr = (value: string | null | undefined) =>
    value ?? PRECISION_COPY.notInformed

  const pace = profileData?.weightChangePace ?? null
  const sweatLevel = profileData?.sweatLevel ?? null
  const trainingStyle = preferenceData?.trainingStyle ?? null
  const bodyFatPercentage = profileData?.bodyFatPercentage ?? null
  const targetDate = profileData?.targetDate ?? null
  const weeklyCardioMinutes = preferenceData?.weeklyCardioMinutes ?? null

  const bodyRows = [
    {
      key: "bodyFatPercentage" as const,
      label: PRECISION_COPY.fields.bodyFatPercentage.label,
      value: describeOr(
        bodyFatPercentage === null
          ? null
          : `${formatNumber(bodyFatPercentage, 1)} %`,
      ),
    },
    ...(hasPace
      ? [
          {
            key: "weightChangePace" as const,
            label: PRECISION_COPY.fields.weightChangePace.label,
            value: describeOr(
              pace === null
                ? null
                : PRECISION_COPY.describePace(
                    WEIGHT_CHANGE_PACE_LABELS[pace],
                    describeWeeklyChange(pace),
                  ),
            ),
          },
          {
            key: "targetDate" as const,
            label: PRECISION_COPY.fields.targetDate.label,
            value: describeOr(
              targetDate === null ? null : formatCalendarDay(targetDate),
            ),
          },
        ]
      : []),
  ]

  const hydrationRows = [
    {
      key: "sweatLevel" as const,
      label: PRECISION_COPY.fields.sweatLevel.label,
      value: describeOr(
        sweatLevel === null ? null : SWEAT_LEVEL_LABELS[sweatLevel],
      ),
    },
  ]

  const workoutRows = [
    {
      key: "trainingStyle" as const,
      label: PRECISION_COPY.fields.trainingStyle.label,
      value: describeOr(
        trainingStyle === null ? null : TRAINING_STYLE_LABELS[trainingStyle],
      ),
    },
    {
      key: "weeklyCardioMinutes" as const,
      label: PRECISION_COPY.fields.weeklyCardioMinutes.label,
      value: describeOr(
        weeklyCardioMinutes === null
          ? null
          : PRECISION_COPY.describeMinutes(formatNumber(weeklyCardioMinutes)),
      ),
    },
  ]

  const describeChoiceOptions = (): {
    options: ChoiceSheetOption[]
    value: string | null
  } => {
    if (editingField === "weightChangePace")
      return {
        value: pace,
        options: WEIGHT_CHANGE_PACES.map(option => ({
          value: option,
          label: WEIGHT_CHANGE_PACE_LABELS[option],
          description: PRECISION_COPY.describePace(
            WEIGHT_CHANGE_PACE_DESCRIPTIONS[option],
            describeWeeklyChange(option),
          ),
        })),
      }

    if (editingField === "sweatLevel")
      return {
        value: sweatLevel,
        options: SWEAT_LEVELS.map(option => ({
          value: option,
          label: SWEAT_LEVEL_LABELS[option],
          description: SWEAT_LEVEL_DESCRIPTIONS[option],
        })),
      }

    return {
      value: trainingStyle,
      options: TRAINING_STYLES.map(option => ({
        value: option,
        label: TRAINING_STYLE_LABELS[option],
        description: TRAINING_STYLE_DESCRIPTIONS[option],
      })),
    }
  }

  const choice = describeChoiceOptions()
  const choiceField: ChoiceField =
    editingField !== null && isChoiceField(editingField)
      ? editingField
      : "trainingStyle"
  const valueField: ValueField =
    editingField !== null && !isChoiceField(editingField)
      ? editingField
      : "bodyFatPercentage"
  const valueCopy = PRECISION_COPY.fields[valueField]
  const confidenceLevel = macroTarget.data?.confidence.level ?? "LOW"
  const missingFields = (macroTarget.data?.confidence.missingData ?? []).map(
    missingData => MISSING_DATA_FIELD[missingData],
  )

  const toPressableRow = (row: {
    key: PrecisionField
    label: string
    value: string
  }) => ({
    ...row,
    value: missingFields.includes(row.key)
      ? `${row.value} · ${PRECISION_COPY.improvesTarget}`
      : row.value,
    onPress: () => openField(row.key),
  })

  return {
    onBack: router.back,
    isLoading: profile.isPending || workoutPreference.isPending,
    errorMessage:
      profile.error?.message ?? workoutPreference.error?.message ?? null,
    onRetry: () => {
      profile.refetch()
      workoutPreference.refetch()
      healthProfile.refetch()
    },
    level: {
      tone: confidenceLevel,
      label: MACRO_TARGET_COPY.precision.describeLevel(
        CONFIDENCE_LEVEL_LABELS[confidenceLevel],
      ),
    },
    bodyRows: bodyRows.map(toPressableRow),
    workoutRows: workoutRows.map(toPressableRow),
    hydrationRows: hydrationRows.map(toPressableRow),
    climate,
    steps,
    health: {
      value: healthProfile.data
        ? PRECISION_COPY.health.informed
        : PRECISION_COPY.notInformed,
      onPress: () => router.push("/profile/health"),
    },
    choiceSheet: {
      isVisible: editingField !== null && isChoiceField(editingField),
      title: PRECISION_COPY.fields[choiceField].label,
      description: PRECISION_COPY.fields[choiceField].sheetDescription,
      options: choice.options,
      value: choice.value,
      isSaving,
      onSelect: selectChoice,
      onClose: close,
    },
    valueSheet: {
      isVisible: editingField !== null && !isChoiceField(editingField),
      title: valueCopy.label,
      description: valueCopy.sheetDescription,
      inputLabel: valueCopy.inputLabel,
      placeholder: valueCopy.placeholder,
      unit: "unit" in valueCopy ? valueCopy.unit : undefined,
      value: inputValue,
      error: inputError,
      clearLabel:
        valueField === "targetDate"
          ? PRECISION_COPY.noDate
          : PRECISION_COPY.unknown,
      isSaving,
      onChangeText: (value: string) => {
        setInputError(undefined)
        setInputValue(
          valueField === "targetDate" ? maskInputDate(value) : value,
        )
      },
      onSave: saveValue,
      onClear: clearValue,
      onClose: close,
    },
  }
}

export type PrecisionState = ReturnType<typeof usePrecision>

export default usePrecision
