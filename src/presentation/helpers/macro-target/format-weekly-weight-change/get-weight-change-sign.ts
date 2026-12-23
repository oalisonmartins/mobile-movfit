export function getWeightChangeSign(value: number) {
  if (value > 0) {
    return "+"
  }

  if (value < 0) {
    return "−"
  }

  return ""
}
