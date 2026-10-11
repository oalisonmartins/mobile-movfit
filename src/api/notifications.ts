import { useEffect } from "react"
import EventSource from "react-native-sse"

import { useNotificationsStore } from "@/stores/notifications"
import { API_URL, tokenStorage } from "./client"

type StreamEvent = "weight-log-notification"

/** Conecta ao SSE de notificações enquanto o usuário estiver logado */
export const useNotificationStream = (enabled: boolean) => {
  const push = useNotificationsStore(s => s.push)

  useEffect(() => {
    const tokens = tokenStorage.get()
    if (!enabled || !tokens) return

    const source = new EventSource<StreamEvent>(`${API_URL}/notification/stream`, {
      headers: { Authorization: `Bearer ${tokens.accessToken}` },
      pollingInterval: 30_000, // reconecta se cair
    })

    source.addEventListener("weight-log-notification", event => {
      try {
        const data = JSON.parse(event.data ?? "{}") as { message?: string }
        if (data.message) push({ type: "weight", message: data.message })
      } catch {
        // payload inválido: ignora
      }
    })

    return () => {
      source.removeAllEventListeners()
      source.close()
    }
  }, [enabled, push])
}
