import { isValid } from "date-fns"

export const parseDisplayedDate = (date: unknown) => {
  if (typeof date === "number") {
    return new Date(date).toISOString()
  }

  if (typeof date !== "string") {
    return undefined
  }

  // biome-ignore format: ternário legível
  const parsedDate = /^\d+$/.test(date)
    ? new Date(Number(date))
    : new Date(date)

  if (isValid(parsedDate)) {
    return parsedDate.toISOString()
  }

  return undefined
}
