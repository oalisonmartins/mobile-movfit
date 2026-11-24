import { COMMON_TIMEZONES } from "@/constants/timezones"

// biome-ignore format: ternário legível
export const getSupportedTimezones = () => {
  const supportedTimezones = "supportedValuesOf" in Intl 
    ? Intl.supportedValuesOf("timeZone") 
    : []

  return supportedTimezones.length > 0 
    ? supportedTimezones 
    : COMMON_TIMEZONES
}
