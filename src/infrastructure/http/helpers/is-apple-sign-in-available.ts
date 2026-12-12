import * as AppleAuthentication from "expo-apple-authentication"
import { Platform } from "react-native"

export async function isAppleSignInAvailable() {
  if (Platform.OS !== "ios") {
    return false
  }
  return AppleAuthentication.isAvailableAsync()
}
