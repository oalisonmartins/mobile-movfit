import { router } from "expo-router"
import { useUnistyles } from "react-native-unistyles"
import type { MacroTargetMissingData } from "@/application/adapters/macro-target"
import { formatNumber } from "@/application/helpers/numbers/format-number"
import { useGetMacroTarget } from "@/application/hooks/data/macro-target/use-get-macro-target"
import { useUpdateMacroTargetSettings } from "@/application/hooks/data/macro-target/use-update-macro-target-settings"
import { CONFIDENCE_LEVEL_LABELS } from "@/presentation/constants/labels"
import { MISSING_DATA_FIELD } from "@/presentation/constants/precision"
import { MACRO_TARGET_COPY } from "@/presentation/copies/screens/macro-target"
import { describeExpectedPace } from "@/presentation/helpers/macro-target/describe-expected-pace"
import { useMacroTargetSuggestion } from "@/presentation/hooks/use-macro-target-suggestion"
import type { UpdateMacroTargetSettingsInput } from "@/shared/contracts/macro-target"
import { joinWithAnd } from "@/shared/helpers/join-with-and"
import { toast } from "@/shared/lib/toast"

const EVOLUTION_CALIBRATION: MacroTargetMissingData = "EVOLUTION_CALIBRATION"

function openPrecision(missingData: MacroTargetMissingData | undefined) {
  const field = missingData ? MISSING_DATA_FIELD[missingData] : undefined

  router.push({
    pathname: "/profile/precision",
    params: field ? { field } : {},
  })
}

function lowercaseFirst(text: string) {
  return text.charAt(0).toLocaleLowerCase() + text.slice(1)
}

export function useTargetOverview() {
  const {
    theme: { colors },
  } = useUnistyles()
  const macroTarget = useGetMacroTarget()
  const updateSettings = useUpdateMacroTargetSettings()
  const suggestion = useMacroTargetSuggestion()
  const data = macroTarget.data
  const macroColors = colors.progress.macros

  function changeSettings(input: UpdateMacroTargetSettingsInput) {
    updateSettings.mutate(input, {
      onError: () => {
        return toast.error(MACRO_TARGET_COPY.saveError)
      },
    })
  }

  const missingData = data?.confidence.missingData ?? []
  const missingFields = missingData.filter(item => {
    return item !== EVOLUTION_CALIBRATION
  })
  const workoutDay = data?.macroTarget.trainingDay
  const restDay = data?.macroTarget.restDay
  const usesTrainingDayTargets = data?.settings.usesTrainingDayTargets ?? false

  return {
    onBack: router.back,
    isLoading: macroTarget.isPending,
    errorMessage: macroTarget.error?.message ?? null,
    onRetry: macroTarget.refetch,
    hasSuggestion: suggestion.hasSuggestion,
    onOpenSuggestion: suggestion.open,
    suggestionSheet: suggestion.sheet,
    summary: {
      calories: formatNumber(data?.macroTarget.calories ?? 0),
      caloriesUnit: MACRO_TARGET_COPY.caloriesUnit,
      hint: MACRO_TARGET_COPY.hint,
      goals: [
        {
          key: "protein",
          value: `${formatNumber(data?.macroTarget.proteinsInGrams ?? 0)} g`,
          label: MACRO_TARGET_COPY.goals.protein,
          color: macroColors.protein,
        },
        {
          key: "carbs",
          value: `${formatNumber(data?.macroTarget.carbohydratesInGrams ?? 0)} g`,
          label: MACRO_TARGET_COPY.goals.carbs,
          color: macroColors.carbs,
        },
        {
          key: "fat",
          value: `${formatNumber(data?.macroTarget.fatsInGrams ?? 0)} g`,
          label: MACRO_TARGET_COPY.goals.fat,
          color: macroColors.fat,
        },
        {
          key: "fiber",
          value: `${formatNumber(data?.macroTarget.fibersInGrams ?? 0)} g`,
          label: MACRO_TARGET_COPY.goals.fiber,
          color: colors.text.secondary,
        },
      ],
    },
    calculation: [
      {
        key: "basal",
        label: MACRO_TARGET_COPY.calculation.basal,
        description: MACRO_TARGET_COPY.calculation.basalDescription,
        value: MACRO_TARGET_COPY.describeKcal(
          formatNumber(data?.calculation.basalMetabolicRateInKcal ?? 0),
        ),
      },
      {
        key: "maintenance",
        label: MACRO_TARGET_COPY.calculation.maintenance,
        description: MACRO_TARGET_COPY.calculation.maintenanceDescription,
        value: MACRO_TARGET_COPY.describeKcal(
          formatNumber(data?.calculation.maintenanceInKcal ?? 0),
        ),
      },
      {
        key: "pace",
        label: MACRO_TARGET_COPY.calculation.pace,
        description: describeExpectedPace(
          data?.calculation.expectedWeeklyWeightChange ?? 0,
          data?.unitSystem ?? "METRIC",
        ),
        value: undefined,
      },
    ],
    precision: {
      level: data?.confidence.level ?? "LOW",
      levelLabel: MACRO_TARGET_COPY.precision.describeLevel(
        CONFIDENCE_LEVEL_LABELS[data?.confidence.level ?? "LOW"],
      ),
      levelDescription:
        MACRO_TARGET_COPY.precision.levelDescriptions[
          data?.confidence.level ?? "LOW"
        ],
      improve:
        missingFields.length > 0
          ? {
              description: MACRO_TARGET_COPY.precision.describeMissing(
                joinWithAnd(
                  missingFields.map((item, index) => {
                    const label = MACRO_TARGET_COPY.precision.missingData[item]

                    return index === 0 ? label : lowercaseFirst(label)
                  }),
                ),
              ),
              onPress: () => {
                openPrecision(missingFields[0])
              },
            }
          : null,
    },
    dayTargets:
      usesTrainingDayTargets && workoutDay && restDay
        ? [
            {
              key: "workout",
              label: MACRO_TARGET_COPY.dayTargets.workoutDay,
              value: MACRO_TARGET_COPY.describeKcal(
                formatNumber(workoutDay.calories),
              ),
            },
            {
              key: "rest",
              label: MACRO_TARGET_COPY.dayTargets.restDay,
              value: MACRO_TARGET_COPY.describeKcal(
                formatNumber(restDay.calories),
              ),
            },
          ]
        : [],
    settings: {
      allowsEvolutionSuggestions:
        data?.settings.allowsEvolutionSuggestions ?? false,
      usesTrainingDayTargets,
      onChangeEvolutionSuggestions: (allowsEvolutionSuggestions: boolean) => {
        changeSettings({ allowsEvolutionSuggestions })
      },
      onChangeWorkoutDayTargets: (usesTrainingDayTargets: boolean) => {
        changeSettings({ usesTrainingDayTargets })
      },
    },
  }
}

export type UseTargetOverviewReturn = ReturnType<typeof useTargetOverview>
