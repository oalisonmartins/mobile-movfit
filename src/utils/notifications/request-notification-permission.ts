import notifee, { AuthorizationStatus } from "@notifee/react-native"

export const requestNotificationPermission = async () => {
  const { authorizationStatus } = await notifee.requestPermission()

  return authorizationStatus >= AuthorizationStatus.AUTHORIZED
}
