import { DEFAULT_TIMEZONE } from "@/constants/locale"

export const getDeviceTimezone = () => {
  const { timeZone } = new Intl.DateTimeFormat().resolvedOptions()

  return timeZone || DEFAULT_TIMEZONE
}
