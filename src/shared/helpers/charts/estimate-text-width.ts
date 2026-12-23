import { AVERAGE_CHARACTER_WIDTH_RATIO } from "@/shared/constants/charts/layout"

export function estimateTextWidth(text: string, fontSize: number) {
  return text.length * fontSize * AVERAGE_CHARACTER_WIDTH_RATIO
}
