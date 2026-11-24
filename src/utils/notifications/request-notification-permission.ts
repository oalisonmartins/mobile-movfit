import notifee, { AuthorizationStatus } from "@notifee/react-native"

export const requestNotificationPermission = async () => {
  const { authorizationStatus } = await notifee.requestPermission()

  if (authorizationStatus >= AuthorizationStatus.AUTHORIZED) {
    return true
  }

  return false
}
