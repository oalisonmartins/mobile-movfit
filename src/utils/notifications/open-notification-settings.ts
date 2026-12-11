import notifee from "@notifee/react-native"
import { Linking, Platform } from "react-native"

// Notifee's openNotificationSettings is a no-op on iOS, where the app's settings page holds the notification switch.
export const openNotificationSettings = () =>
  Platform.OS === "android"
    ? notifee.openNotificationSettings()
    : Linking.openSettings()
