export function parseDecimal(value: string) {
  return Number(value.trim().replace(",", "."))
}
