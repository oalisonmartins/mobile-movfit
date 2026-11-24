import { useHydratedNotifications } from "@/hooks/notifications/use-hydrated-notifications"
import { useClimateWaterGoalNotification } from "./use-climate-water-goal-notification"
import { useTargetSuggestionNotification } from "./use-target-suggestion-notification"

export const useGoalChangeNotifications = () => {
  const isNotificationsHydrated = useHydratedNotifications()

  useClimateWaterGoalNotification(isNotificationsHydrated)
  useTargetSuggestionNotification(isNotificationsHydrated)
}
