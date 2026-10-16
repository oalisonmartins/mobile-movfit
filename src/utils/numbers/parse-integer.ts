export const parseInteger = (value: string) => {
  const digits = value.replace(/\D/g, "")

  return Number.parseInt(digits, 10) || 0
}
