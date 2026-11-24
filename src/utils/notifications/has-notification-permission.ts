import notifee, { AuthorizationStatus } from "@notifee/react-native"

export const hasNotificationPermission = async () => {
  const { authorizationStatus } = await notifee.getNotificationSettings()

  if (authorizationStatus >= AuthorizationStatus.AUTHORIZED) {
    return true
  }

  return false
}
