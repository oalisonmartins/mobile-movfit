import {
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  Inter_800ExtraBold,
  useFonts,
} from "@expo-google-fonts/inter"
import { JetBrainsMono_500Medium } from "@expo-google-fonts/jetbrains-mono"
import { Stack } from "expo-router"
import * as SplashScreen from "expo-splash-screen"
import { StatusBar } from "expo-status-bar"
import { useEffect } from "react"
import { ActivityIndicator, View } from "react-native"
import { GestureHandlerRootView } from "react-native-gesture-handler"
import { SafeAreaProvider } from "react-native-safe-area-context"

import { useNotificationStream } from "@/api/notifications"
import { useMe, useOnboardingStatus } from "@/api/profile"
import { AppProviders } from "@/components/AppProviders"
import { ErrorState } from "@/components/Feedback"
import { useSession } from "@/stores/session"
import { useTheme } from "@/theme/ThemeProvider"

SplashScreen.preventAutoHideAsync()

export { ErrorBoundary } from "@/components/ErrorBoundary"

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    Inter_800ExtraBold,
    JetBrainsMono_500Medium,
  })

  if (!fontsLoaded) return null

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <AppProviders>
          <RootStack />
        </AppProviders>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  )
}

function RootStack() {
  const { colors, scheme, sizes } = useTheme()
  const status = useSession(s => s.status)
  const bootstrap = useSession(s => s.bootstrap)

  useEffect(() => {
    bootstrap()
  }, [bootstrap])

  const signedIn = status === "signedIn"
  const onboarding = useOnboardingStatus(signedIn)
  const onboarded = !!onboarding.data?.isOnboardingCompleted
  // Carrega o usuário (e o fuso) assim que o app é liberado
  useMe(signedIn && onboarded)
  useNotificationStream(signedIn && onboarded)

  const loading = status === "loading" || (signedIn && onboarding.isPending)

  useEffect(() => {
    if (!loading) SplashScreen.hideAsync()
  }, [loading])

  if (loading) {
    return (
      <View
        style={{ flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: colors.surface.background }}
      >
        <ActivityIndicator color={colors.status.activityIndicator} />
      </View>
    )
  }

  if (signedIn && onboarding.isError) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          padding: sizes.screen.paddingX,
          backgroundColor: colors.surface.background,
        }}
      >
        <ErrorState message={onboarding.error.message} onRetry={() => onboarding.refetch()} />
      </View>
    )
  }

  return (
    <>
      <StatusBar style={scheme === "dark" ? "light" : "dark"} />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.surface.background } }}>
        <Stack.Protected guard={!signedIn}>
          <Stack.Screen name="(auth)" />
        </Stack.Protected>
        <Stack.Protected guard={signedIn && !onboarded}>
          <Stack.Screen name="(onboarding)" />
        </Stack.Protected>
        <Stack.Protected guard={signedIn && onboarded}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="dieta/nova" />
          <Stack.Screen name="treino/novo" />
          <Stack.Screen name="treino/executar" options={{ gestureEnabled: false }} />
        </Stack.Protected>
      </Stack>
    </>
  )
}
