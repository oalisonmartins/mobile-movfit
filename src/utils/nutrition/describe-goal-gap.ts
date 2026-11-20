import { formatNumber } from "@/utils/numbers/format-number"

interface DescribeGoalGapInput {
  consumed: number
  target: number
  unit: string
  isLimit?: boolean
}

export const describeGoalGap = ({
  consumed,
  target,
  unit,
  isLimit = false,
}: DescribeGoalGapInput) => {
  const gap = target - consumed

  if (target <= 0) return "Sem meta"
  if (isLimit)
    return gap >= 0
      ? `${formatNumber(gap)} ${unit} até o limite`
      : `${formatNumber(-gap)} ${unit} acima do limite`
  if (gap > 0) return `Faltam ${formatNumber(gap)} ${unit}`
  if (gap === 0) return "Meta batida"

  return `${formatNumber(-gap)} ${unit} acima`
}
