import notifee, { AuthorizationStatus } from "@notifee/react-native"

export const hasNotificationPermission = async () => {
  const { authorizationStatus } = await notifee.getNotificationSettings()

  return authorizationStatus >= AuthorizationStatus.AUTHORIZED
}
