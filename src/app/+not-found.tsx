import { router, Stack } from "expo-router"
import { NotFoundScreen } from "@/presentation/screens/not-found/not-found"

export default function NotFoundContainer() {
  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <NotFoundScreen
        onGoHome={() => {
          router.replace("/")
        }}
      />
    </>
  )
}
