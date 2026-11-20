// O tooltip repassa `null`/"-" para pontos sem dado (ex.: músculo sem medida naquela data).
export const createValueFormatter = (
  formatValue: (value: number) => string,
) => {
  return (value: unknown) =>
    typeof value === "number" ? formatValue(value) : "—"
}
