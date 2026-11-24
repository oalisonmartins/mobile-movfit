import { ProgressionContext } from "./types"

export const describeLoad = (
  { last, formatKg }: ProgressionContext,
  isBodyweight: boolean,
) => {
  if (!isBodyweight) {
    return formatKg(last.topWeightInKg)
  }

  if (last.topWeightInKg > 0) {
    return `peso corporal + ${formatKg(last.topWeightInKg)}`
  }

  return "peso corporal"
}
