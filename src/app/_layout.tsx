import {
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  Inter_800ExtraBold,
  useFonts,
} from "@expo-google-fonts/inter"
import { JetBrainsMono_500Medium } from "@expo-google-fonts/jetbrains-mono"
import { useQuery } from "@tanstack/react-query"
import { Stack } from "expo-router"
import * as SplashScreen from "expo-splash-screen"
import { StatusBar } from "expo-status-bar"
import { useEffect } from "react"
import { ActivityIndicator, View } from "react-native"
import { GestureHandlerRootView } from "react-native-gesture-handler"
import { KeyboardProvider } from "react-native-keyboard-controller"
import { SafeAreaProvider } from "react-native-safe-area-context"
import { AppProviders } from "@/components/AppProviders"
import { ErrorState } from "@/components/Feedback"
import { IS_NOTIFICATION_STREAM_ENABLED } from "@/constants/features"
import { isIncompleteOnboarding, useAuth } from "@/contexts/auth"
import { useTheme } from "@/contexts/theme"
import { useOnboardingStatus } from "@/hooks/queries/onboarding/use-onboarding-status"
import { meOptions } from "@/hooks/queries/user/use-me"
import { useNotificationStream } from "@/hooks/use-notification-stream"
import { useSession } from "@/stores/session"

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

  if (!fontsLoaded) {
    return null
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <KeyboardProvider statusBarTranslucent navigationBarTranslucent>
          <AppProviders>
            <RootStack />
          </AppProviders>
        </KeyboardProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  )
}

const RootStack = () => {
  const { colors, scheme, sizes } = useTheme()

  const { tokens } = useSession()
  const { isRestoring } = useAuth()
  const me = useQuery({
    ...meOptions(),
    enabled: tokens !== null,
  })

  const onboarding = useOnboardingStatus(tokens !== null)
  const isSignedIn = tokens !== null
  const isOnboardingIncomplete = me.isError && isIncompleteOnboarding(me.error)
  const isAuthenticated = isSignedIn && (me.isSuccess || isOnboardingIncomplete)
  const onboarded = !!me.data?.hasCompletedOnboarding
  const isLoading = isRestoring || (isSignedIn && me.isPending)

  useNotificationStream(IS_NOTIFICATION_STREAM_ENABLED && isAuthenticated && onboarded)

  useEffect(() => {
    if (!isLoading) {
      SplashScreen.hideAsync()
    }
  }, [isLoading])

  if (isLoading) {
    return (
      <View
        style={{ flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: colors.surface.background }}
      >
        <ActivityIndicator color={colors.status.activityIndicator} />
      </View>
    )
  }

  if (isSignedIn && me.isError && !isOnboardingIncomplete) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          padding: sizes.screen.paddingX,
          backgroundColor: colors.surface.background,
        }}
      >
        <ErrorState message={me.error.message} onRetry={() => me.refetch()} />
      </View>
    )
  }

  if (tokens !== null && onboarding.isError) {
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
        <Stack.Protected guard={tokens === null}>
          <Stack.Screen name="(auth)" />
        </Stack.Protected>

        <Stack.Protected guard={isAuthenticated && !onboarded}>
          <Stack.Screen name="(onboarding)" />
        </Stack.Protected>

        <Stack.Protected guard={isAuthenticated && onboarded}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="diet/new" />
          <Stack.Screen name="workout/new" />
          <Stack.Screen name="workout/execute" options={{ gestureEnabled: false }} />
        </Stack.Protected>
      </Stack>
    </>
  )
}
