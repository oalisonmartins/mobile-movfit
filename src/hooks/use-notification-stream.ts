import { secondsToMilliseconds } from "date-fns"
import { useEffect } from "react"
import EventSource from "react-native-sse"
import { useNotificationsStore } from "@/stores/notifications"
import { useSession } from "@/stores/session"

type StreamEvent = "weight-log-notification"

interface StreamPayload {
  message?: string
}

const RECONNECT_INTERVAL_IN_MS = secondsToMilliseconds(30)

export const useNotificationStream = (enabled: boolean) => {
  const push = useNotificationsStore(state => state.push)

  useEffect(() => {
    const { tokens } = useSession.getState()

    if (!enabled || !tokens) {
      return
    }

    const source = new EventSource<StreamEvent>(
      `${process.env.EXPO_PUBLIC_API_URL}/notification/stream`,
      {
        headers: { Authorization: `Bearer ${tokens.accessToken}` },
        pollingInterval: RECONNECT_INTERVAL_IN_MS,
      },
    )

    source.addEventListener("weight-log-notification", event => {
      try {
        const { message } = JSON.parse(event.data ?? "{}") as StreamPayload

        if (message) {
          push({ type: "weight", message })
        }
      } catch {
        return
      }
    })

    return () => {
      source.removeAllEventListeners()
      source.close()
    }
  }, [enabled, push])
}
