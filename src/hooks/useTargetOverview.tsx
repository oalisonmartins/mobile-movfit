import { router } from "expo-router"
import { useUnistyles } from "react-native-unistyles"
import { CONFIDENCE_LEVEL_LABELS } from "@/constants/labels"
import { MISSING_DATA_FIELD } from "@/constants/precision"
import { MACRO_TARGET_COPY } from "@/copies/screens/macro-target"
import type { MacroTargetMissingData } from "@/enums/macro-target"
import { useUpdateMacroTargetSettings } from "@/hooks/mutations/macro-target/use-update-macro-target-settings"
import { useMacroTarget } from "@/hooks/queries/macro-target/use-macro-target"
import { useMacroTargetSuggestion } from "@/hooks/use-macro-target-suggestion"
import { toast } from "@/lib/toast"
import type { UpdateMacroTargetSettingsInput } from "@/types/macro-target"
import { describeExpectedPace } from "@/utils/macro-target/describe-expected-pace"
import { formatNumber } from "@/utils/numbers/format-number"

const EVOLUTION_CALIBRATION: MacroTargetMissingData = "EVOLUTION_CALIBRATION"

const openPrecision = (missingData: MacroTargetMissingData) => {
  const field = MISSING_DATA_FIELD[missingData]

  router.push({
    pathname: "/profile/precision",
    params: field ? { field } : {},
  })
}

const useTargetOverview = () => {
  const {
    theme: { colors },
  } = useUnistyles()
  const macroTarget = useMacroTarget()
  const updateSettings = useUpdateMacroTargetSettings()
  const suggestion = useMacroTargetSuggestion()
  const data = macroTarget.data
  const macroColors = colors.progress.macros

  const changeSettings = (input: UpdateMacroTargetSettingsInput) =>
    updateSettings.mutate(input, {
      onError: () => toast.error(MACRO_TARGET_COPY.saveError),
    })

  const describeHint = () => {
    const trainingDay = data?.macroTarget.trainingDay
    const restDay = data?.macroTarget.restDay

    if (!trainingDay || !restDay) return MACRO_TARGET_COPY.hint

    return MACRO_TARGET_COPY.describeDayTargets(
      formatNumber(trainingDay.calories),
      formatNumber(restDay.calories),
    )
  }

  const missingData = data?.confidence.missingData ?? []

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
      hint: describeHint(),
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
      missing: missingData
        .filter(item => item !== EVOLUTION_CALIBRATION)
        .map(item => ({
          key: item,
          label: MACRO_TARGET_COPY.precision.missingData[item],
          onPress: () => openPrecision(item),
        })),
      footer: missingData.includes(EVOLUTION_CALIBRATION)
        ? MACRO_TARGET_COPY.precision.evolutionFooter
        : undefined,
    },
    settings: {
      allowsEvolutionSuggestions:
        data?.settings.allowsEvolutionSuggestions ?? false,
      usesTrainingDayTargets: data?.settings.usesTrainingDayTargets ?? false,
      onChangeEvolutionSuggestions: (allowsEvolutionSuggestions: boolean) =>
        changeSettings({ allowsEvolutionSuggestions }),
      onChangeTrainingDayTargets: (usesTrainingDayTargets: boolean) =>
        changeSettings({ usesTrainingDayTargets }),
    },
  }
}

export type TargetOverviewState = ReturnType<typeof useTargetOverview>

export default useTargetOverview
