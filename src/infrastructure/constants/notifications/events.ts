import { EventType } from "@notifee/react-native"

export const READ_EVENT_TYPES = [
  EventType.PRESS,
  EventType.ACTION_PRESS,
  EventType.DISMISSED,
]

export const RECEIVED_EVENT_TYPES = [EventType.DELIVERED, ...READ_EVENT_TYPES]
