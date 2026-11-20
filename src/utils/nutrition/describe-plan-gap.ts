import { PLAN_TARGET_TOLERANCE } from "@/constants/diet-plan"
import { formatNumber } from "@/utils/numbers/format-number"

interface DescribePlanGapInput {
  planned: number
  target: number
  unit: string
}

export interface PlanGap {
  text: string
  tone: "success" | "warning" | "muted"
}

export const describePlanGap = ({
  planned,
  target,
  unit,
}: DescribePlanGapInput): PlanGap => {
  if (target <= 0) return { text: "Sem meta", tone: "muted" }

  const difference = Math.round(planned - target)

  if (Math.abs(difference) <= target * PLAN_TARGET_TOLERANCE)
    return { text: "Na meta", tone: "success" }
  if (difference < 0)
    return {
      text: `${formatNumber(-difference)} ${unit} abaixo`,
      tone: "muted",
    }

  return { text: `${formatNumber(difference)} ${unit} acima`, tone: "warning" }
}
