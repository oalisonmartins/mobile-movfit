import notifee, { AuthorizationStatus } from "@notifee/react-native"

export async function requestNotificationPermission() {
  const { authorizationStatus } = await notifee.requestPermission()

  if (authorizationStatus >= AuthorizationStatus.AUTHORIZED) {
    return true
  }

  return false
}
