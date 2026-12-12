import { useEffect } from "react"
import { GOAL_CHANGES_COPY } from "@/presentation/copies/notifications/goal-changes"
import { useMacroTarget } from "@/presentation/hooks/data/macro-target/use-macro-target"
import { receiveNotificationOnce } from "@/utils/notifications/receive-notification-once"

export const useTargetSuggestionNotification = () => {
  const macroTarget = useMacroTarget()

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
