import notifee, { AuthorizationStatus } from "@notifee/react-native"

export async function hasNotificationPermission() {
  const { authorizationStatus } = await notifee.getNotificationSettings()

  if (authorizationStatus >= AuthorizationStatus.AUTHORIZED) {
    return true
  }

  return false
}
