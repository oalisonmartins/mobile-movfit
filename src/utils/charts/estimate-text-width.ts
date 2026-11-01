const AVERAGE_CHARACTER_WIDTH_RATIO = 0.64

export const estimateTextWidth = (text: string, fontSize: number) => {
  return text.length * fontSize * AVERAGE_CHARACTER_WIDTH_RATIO
}
