import { isToday } from "date-fns"
import { CLOCK_FORMAT } from "@/constants/dates/formats"
import { CONNECTIVITY_COPY } from "@/presentation/copies/screens/connectivity"
import { useConnectivity as useConnectivityStore } from "@/presentation/stores/connectivity"
import { formatInTimezone } from "@/utils/dates/format-in-timezone"

const SHORT_DATE_FORMAT = "d MMM"

export const useConnectivity = () => {
  const isOffline = useConnectivityStore(({ state }) => state.isOffline)
  const lastOnlineAt = useConnectivityStore(({ state }) => state.lastOnlineAt)

  return {
    isOffline,
    message: CONNECTIVITY_COPY.describeOffline({
      day: isToday(lastOnlineAt)
        ? CONNECTIVITY_COPY.today
        : formatInTimezone(lastOnlineAt, SHORT_DATE_FORMAT),
      time: formatInTimezone(lastOnlineAt, CLOCK_FORMAT),
    }),
  }
}
