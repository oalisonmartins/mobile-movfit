import { AVERAGE_CHARACTER_WIDTH_RATIO } from "@/constants/charts/layout"

export const estimateTextWidth = (text: string, fontSize: number) => {
  return text.length * fontSize * AVERAGE_CHARACTER_WIDTH_RATIO
}
