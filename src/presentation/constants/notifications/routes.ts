import { Href } from "expo-router"
import { AppNotification } from "@/application/contracts/notification"

export const NOTIFICATION_ROUTES: Record<AppNotification["type"], Href> = {
  weight: "/progress",
  hydration: "/hydration",
  workout: "/workout-plan",
  target: "/profile/target",
  meal: "/active-diet",
  summary: "/weekly-summary",
}
