export const parseDecimal = (value: string) => {
  return Number(value.trim().replace(",", "."))
}
