export const toHexChannel = (value: number) => {
  return Math.round(value).toString(16).padStart(2, "0")
}
