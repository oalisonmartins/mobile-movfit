import { useClimateHydrationGoalNotification } from "./use-climate-hydration-goal-notification"
import { useTargetSuggestionNotification } from "./use-target-suggestion-notification"

export const useGoalChangeNotifications = () => {
  useClimateHydrationGoalNotification()
  useTargetSuggestionNotification()
}
