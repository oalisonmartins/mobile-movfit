import { secondsToMilliseconds } from "date-fns"
import { useEffect } from "react"
import EventSource from "react-native-sse"
import { queryClient } from "@/lib/query/client"
import { keys } from "@/lib/query/keys"
import { useNotifications } from "@/stores/notifications"
import { useSession } from "@/stores/session"
import type { AppNotification } from "@/types/notification"

type StreamEvent =
  | "weight-log-notification"
  | "hydration-goal-notification"
  | "macro-target-suggestion-notification"

interface StreamPayload {
  message?: string
}

const RECONNECT_INTERVAL_IN_MS = secondsToMilliseconds(30)

export const useNotificationStream = (enabled: boolean) => {
  const push = useNotifications(({ actions }) => actions.push)

  useEffect(() => {
    const { tokens } = useSession.getState().state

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

    const listen = ({
      event,
      type,
      queryKey,
    }: {
      event: StreamEvent
      type: AppNotification["type"]
      queryKey?: readonly unknown[]
    }) =>
      source.addEventListener(event, streamEvent => {
        try {
          const { message } = JSON.parse(
            streamEvent.data ?? "{}",
          ) as StreamPayload

          if (!message) return

          push({ type, message })
          if (queryKey) queryClient.invalidateQueries({ queryKey })
        } catch {
          return
        }
      })

    listen({ event: "weight-log-notification", type: "weight" })
    listen({
      event: "hydration-goal-notification",
      type: "water",
      queryKey: keys.hydrations.all(),
    })
    listen({
      event: "macro-target-suggestion-notification",
      type: "target",
      queryKey: keys.macroTarget.all(),
    })

    return () => {
      source.removeAllEventListeners()
      source.close()
    }
  }, [enabled, push])
}
