import { useEffect } from "react"
import { receiveNotificationOnce } from "@/application/helpers/notifications/receive-notification-once"
import { useGetMacroTarget } from "@/application/hooks/data/macro-target/use-get-macro-target"
import { GOAL_CHANGES_COPY } from "@/presentation/copies/notifications/goal-changes"

export function useTargetSuggestionNotification() {
  const macroTarget = useGetMacroTarget()

  const pendingSuggestionId = macroTarget.data?.pendingSuggestion?.id

  useEffect(() => {
    if (pendingSuggestionId === undefined) {
      return
    }

    receiveNotificationOnce({
      sourceId: `macro-target-suggestion-${pendingSuggestionId}`,
      type: "target",
      message: GOAL_CHANGES_COPY.targetSuggestion,
    })
  }, [pendingSuggestionId])
}
