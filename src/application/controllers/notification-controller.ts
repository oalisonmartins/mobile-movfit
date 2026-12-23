import type { Event } from "@notifee/react-native"
import type { ReplaceRemindersInput } from "@/application/contracts/reminders"
import { handleNotificationEvent } from "@/application/helpers/notifications/handle-notification-event"
import { cancelRestTimerNotifications } from "@/application/helpers/notifications/rest-timer/cancel-rest-timer-notifications"
import { handleRestTimerEvent } from "@/application/helpers/notifications/rest-timer/handle-rest-timer-event"
import { scheduleRestTimerNotifications } from "@/application/helpers/notifications/rest-timer/schedule-rest-timer-notifications"
import { syncDisplayedNotifications } from "@/application/helpers/notifications/sync-displayed-notifications"
import { notificationInbox } from "@/application/notifications/notification"
import { reminderScheduler } from "@/application/notifications/reminder"
import { weightReminderScheduler } from "@/application/notifications/weight-reminder"
import type { WeightReminderSettings } from "@/application/types/stores/weight-reminder"
import type { AppNotification } from "@/domain/types/notification"
import { hasNotificationPermission } from "@/infrastructure/helpers/notifications/has-notification-permission"
import { openNotificationSettings } from "@/infrastructure/helpers/notifications/open-notification-settings"
import { requestNotificationPermission } from "@/infrastructure/helpers/notifications/request-notification-permission"

interface NotificationPermissions {
  hasNotificationPermission(): Promise<boolean>
  openNotificationSettings(): Promise<void>
  requestNotificationPermission(): Promise<boolean>
}

export class NotificationController {
  constructor(private readonly permissions: NotificationPermissions) {}

  handleNotificationEvent(event: Event) {
    return handleNotificationEvent(event)
  }

  hasNotificationPermission() {
    return this.permissions.hasNotificationPermission()
  }

  openNotificationSettings() {
    return this.permissions.openNotificationSettings()
  }

  requestNotificationPermission() {
    return this.permissions.requestNotificationPermission()
  }

  cancelRestTimerNotifications() {
    return cancelRestTimerNotifications()
  }

  handleRestTimerEvent(event: Event) {
    return handleRestTimerEvent(event)
  }

  scheduleRestTimerNotifications(endsAt: number) {
    return scheduleRestTimerNotifications(endsAt)
  }

  syncDisplayedNotifications() {
    return syncDisplayedNotifications()
  }

  markAsRead(notification: AppNotification) {
    return notificationInbox.markAsRead(notification)
  }

  removeExpired() {
    notificationInbox.removeExpired()
  }

  syncReminders(input: ReplaceRemindersInput) {
    return reminderScheduler.sync(input)
  }

  syncWeightReminders(input: {
    settings: WeightReminderSettings
    timezone?: string
  }) {
    return weightReminderScheduler.sync(input)
  }
}

export const notificationController = new NotificationController({
  hasNotificationPermission,
  openNotificationSettings,
  requestNotificationPermission,
})
