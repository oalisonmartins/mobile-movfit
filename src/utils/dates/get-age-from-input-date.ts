import { differenceInYears } from "date-fns"
import { nowInTimezone } from "./now-in-timezone"
import { parseApiDate } from "./parse-api-date"
import { parseInputDate } from "./parse-input-date"

export const getAgeFromInputDate = (value: string) => {
  const birthDate = parseInputDate(value)

  if (birthDate === null) {
    return null
  }

  const age = differenceInYears(nowInTimezone(), parseApiDate(birthDate))

  // biome-ignore format: ternário legível
  return age >= 0 
   ? age 
   : null
}
