import type { Option } from "@/domain/types/option"
import { getDeviceTimezone } from "../get-device-timezone"
import { getSupportedTimezones } from "./get-supported-timezones"

export const getTimezoneOptions = (): Option[] => {
  const timezones = new Set([getDeviceTimezone(), ...getSupportedTimezones()])

  return Array.from(timezones).map(timezone => ({
    value: timezone,
    label: timezone.replaceAll("_", " "),
  }))
}
