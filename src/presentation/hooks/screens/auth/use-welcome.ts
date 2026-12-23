import { router } from "expo-router"
import { useSafeAreaInsets } from "react-native-safe-area-context"

export function useWelcome() {
  const safeAreaInsets = useSafeAreaInsets()

  function openSignUpPage() {
    router.push("/(auth)/sign-up")
  }

  function openSignInPage() {
    router.push("/(auth)/sign-in")
  }

  return {
    safeAreaInsets,
    openSignUpPage,
    openSignInPage,
  }
}
