import { router } from "expo-router"
import { useSafeAreaInsets } from "react-native-safe-area-context"

const useWelcome = () => {
  const safeAreaInsets = useSafeAreaInsets()

  const openSignup = () => router.push("/(auth)/signup")

  const openSignin = () => router.push("/(auth)/signin")

  return {
    safeAreaInsets,
    onCreateAccountPress: openSignup,
    onSigninPress: openSignin,
  }
}

export default useWelcome
