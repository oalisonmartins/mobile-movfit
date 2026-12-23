import { formatCalendarDay } from "@/application/helpers/dates/format-calendar-day"
import { formatNumber } from "@/application/helpers/numbers/format-number"
import {
  SWEAT_LEVEL_LABELS,
  TRAINING_STYLE_LABELS,
  WEIGHT_CHANGE_PACE_LABELS,
} from "@/presentation/constants/labels"
import type { PrecisionField } from "@/presentation/constants/precision"
import { PRECISION_COPY } from "@/presentation/copies/screens/precision"
import type { ChoiceValues } from "./build-choice-options"

interface RowOptions extends ChoiceValues {
  bodyFatPercentage: number | null
  targetDate: Parameters<typeof formatCalendarDay>[0] | null
  weeklyCardioMinutes: number | null
  hasPace: boolean
  missingFields: readonly (PrecisionField | undefined)[]
  openField: (field: PrecisionField) => void
}

export function buildPrecisionRows({
  pace,
  sweatLevel,
  trainingStyle,
  describeWeeklyChange,
  bodyFatPercentage,
  targetDate,
  weeklyCardioMinutes,
  hasPace,
  missingFields,
  openField,
}: RowOptions) {
  function describeOr(value: string | null | undefined) {
    return value ?? PRECISION_COPY.notInformed
  }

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

  function toPressableRow(row: {
    key: PrecisionField
    label: string
    value: string
  }) {
    return {
      ...row,
      value: missingFields.includes(row.key)
        ? `${row.value} · ${PRECISION_COPY.improvesTarget}`
        : row.value,
      onPress: () => {
        openField(row.key)
      },
    }
  }

  return {
    bodyRows: bodyRows.map(toPressableRow),
    workoutRows: workoutRows.map(toPressableRow),
    hydrationRows: hydrationRows.map(toPressableRow),
  }
}
