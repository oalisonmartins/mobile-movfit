import { Href } from "expo-router"
import { AppNotification } from "@/types/notification"

export const WEIGHT_REMINDER_CHANNEL = {
  id: "weight-reminders",
  name: "Lembretes de pesagem",
} as const

export const WEIGHT_REMINDER_ID_PREFIX = "weight-reminder-"

export const WEIGHT_REMINDER_TIME_IN_SECONDS = 7 * 3600

export const WEIGHT_REMINDER_INTERVAL_DAYS = 14

export const WEIGHT_REMINDER_SCHEDULED_COUNT = 6

export const NOTIFICATION_TYPES = [
  "weight",
  "water",
  "workout",
  "target",
] as const

export const NOTIFICATION_ROUTES: Record<AppNotification["type"], Href> = {
  weight: "/progress",
  water: "/hydration",
  workout: "/workout",
  target: "/profile/target",
}

export const MAX_STORED_NOTIFICATIONS = 30

export const MAX_NOTIFICATION_AGE_IN_DAYS = 30

export const REST_TIMER_CHANNEL = {
  id: "rest-timer",
  name: "Fim do descanso",
} as const

export const REST_TIMER_PROGRESS_CHANNEL = {
  id: "rest-timer-progress",
  name: "Contagem do descanso",
} as const

export const REST_TIMER_CATEGORY_ID = "rest-timer"

export const REST_TIMER_DONE_ID = "rest-timer-done"

export const REST_TIMER_PROGRESS_ID = "rest-timer-progress"

export const REST_TIMER_ACTIONS = {
  nextSet: "rest-next-set",
  extend: "rest-extend",
  skip: "rest-skip",
} as const

export const REST_TIMER_EXTRA_SECONDS = 30
