import { router, Stack } from "expo-router"
import { NotFoundScreen } from "@/presentation/screens/not-found"

const NotFoundContainer = () => (
  <>
    <Stack.Screen options={{ headerShown: false }} />
    <NotFoundScreen onGoHome={() => router.replace("/")} />
  </>
)

export default NotFoundContainer
