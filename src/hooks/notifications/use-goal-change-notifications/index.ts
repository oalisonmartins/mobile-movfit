import { useHydratedNotifications } from "@/hooks/notifications/use-hydrated-notifications"
import { useClimateHydrationGoalNotification } from "./use-climate-hydration-goal-notification"
import { useTargetSuggestionNotification } from "./use-target-suggestion-notification"

export const useGoalChangeNotifications = () => {
  const isNotificationsHydrated = useHydratedNotifications()

  useClimateHydrationGoalNotification(isNotificationsHydrated)
  useTargetSuggestionNotification(isNotificationsHydrated)
}
