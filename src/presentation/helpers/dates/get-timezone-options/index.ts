import { getDeviceTimezone } from "@/shared/helpers/get-device-timezone"
import type { Option } from "@/shared/types/option"
import { getSupportedTimezones } from "./get-supported-timezones"

export function getTimezoneOptions(): Option[] {
  const timezones = new Set([getDeviceTimezone(), ...getSupportedTimezones()])

  return Array.from(timezones).map(timezone => {
    return {
      value: timezone,
      label: timezone.replaceAll("_", " "),
    }
  })
}
