import {
  SWEAT_LEVELS,
  WEIGHT_CHANGE_PACES,
  type WeightChangePace,
} from "@/application/adapters/profile"
import { TRAINING_STYLES } from "@/application/adapters/workout"
import {
  SWEAT_LEVEL_DESCRIPTIONS,
  SWEAT_LEVEL_LABELS,
  TRAINING_STYLE_DESCRIPTIONS,
  TRAINING_STYLE_LABELS,
  WEIGHT_CHANGE_PACE_DESCRIPTIONS,
  WEIGHT_CHANGE_PACE_LABELS,
} from "@/presentation/constants/labels"
import { PRECISION_COPY } from "@/presentation/copies/screens/precision"
import { ChoiceField } from "@/presentation/helpers/is-choice-field"
import type { ChoiceSheetOption } from "@/presentation/types/choice-sheet-option"

export interface ChoiceValues {
  pace: WeightChangePace | null
  sweatLevel: (typeof SWEAT_LEVELS)[number] | null
  trainingStyle: (typeof TRAINING_STYLES)[number] | null
  describeWeeklyChange: (pace: WeightChangePace) => string
}

export function buildChoiceOptions(
  field: ChoiceField | null,
  { pace, sweatLevel, trainingStyle, describeWeeklyChange }: ChoiceValues,
): {
  options: ChoiceSheetOption[]
  value: string | null
} {
  switch (field) {
    case "weightChangePace": {
      return {
        value: pace,
        options: WEIGHT_CHANGE_PACES.map(option => {
          return {
            value: option,
            label: WEIGHT_CHANGE_PACE_LABELS[option],
            description: PRECISION_COPY.describePace(
              WEIGHT_CHANGE_PACE_DESCRIPTIONS[option],
              describeWeeklyChange(option),
            ),
          }
        }),
      }
    }
    case "sweatLevel": {
      return {
        value: sweatLevel,
        options: SWEAT_LEVELS.map(option => {
          return {
            value: option,
            label: SWEAT_LEVEL_LABELS[option],
            description: SWEAT_LEVEL_DESCRIPTIONS[option],
          }
        }),
      }
    }
    case "trainingStyle": {
      return {
        value: trainingStyle,
        options: TRAINING_STYLES.map(option => {
          return {
            value: option,
            label: TRAINING_STYLE_LABELS[option],
            description: TRAINING_STYLE_DESCRIPTIONS[option],
          }
        }),
      }
    }

    case null: {
      return { options: [], value: null }
    }
  }
}
