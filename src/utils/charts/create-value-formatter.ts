export const createValueFormatter = (
  formatValue: (value: number) => string,
) => {
  return (value: unknown) => {
    if (typeof value === "number") {
      return formatValue(value)
    }

    return "—"
  }
}
