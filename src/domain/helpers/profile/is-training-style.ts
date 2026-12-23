import { TRAINING_STYLES, TrainingStyle } from "@/shared/enums/workout"

export function isTrainingStyle(value: string | null): value is TrainingStyle {
  return TRAINING_STYLES.some(style => {
    return style === value
  })
}
