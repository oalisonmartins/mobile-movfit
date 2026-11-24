import { useEffect } from "react"
import { GOAL_CHANGES_COPY } from "@/copies/notifications/goal-changes"
import { useMacroTarget } from "@/hooks/queries/macro-target/use-macro-target"
import { receiveNotificationOnce } from "@/utils/notifications/receive-notification-once"

export const useTargetSuggestionNotification = (isEnabled: boolean) => {
  const macroTarget = useMacroTarget()

  const pendingSuggestionId = macroTarget.data?.pendingSuggestion?.id

  useEffect(() => {
    if (!isEnabled || pendingSuggestionId === undefined) {
      return
    }

    receiveNotificationOnce({
      sourceId: `macro-target-suggestion-${pendingSuggestionId}`,
      type: "target",
      message: GOAL_CHANGES_COPY.targetSuggestion,
    })
  }, [isEnabled, pendingSuggestionId])
}
