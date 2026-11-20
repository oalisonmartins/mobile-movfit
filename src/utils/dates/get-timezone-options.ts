import type { Option } from "@/components/common/Input"
import { COMMON_TIMEZONES } from "@/constants/timezones"
import { getDeviceTimezone } from "./get-device-timezone"

const getSupportedTimezones = () => {
  const supportedTimezones =
    "supportedValuesOf" in Intl ? Intl.supportedValuesOf("timeZone") : []

  return supportedTimezones.length ? supportedTimezones : COMMON_TIMEZONES
}

export const getTimezoneOptions = (): Option[] => {
  const timezones = new Set([getDeviceTimezone(), ...getSupportedTimezones()])

  return [...timezones].map(timezone => ({
    value: timezone,
    label: timezone.replaceAll("_", " "),
  }))
}
