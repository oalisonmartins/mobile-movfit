import { COMMON_TIMEZONES } from "@/shared/constants/timezones"

// biome-ignore format: ternário legível
export function getSupportedTimezones() {
  const supportedTimezones = "supportedValuesOf" in Intl
    ? Intl.supportedValuesOf("timeZone")
    : []

  return supportedTimezones.length > 0
    ? supportedTimezones
    : COMMON_TIMEZONES
}
