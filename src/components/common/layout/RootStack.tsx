import { useQuery } from "@tanstack/react-query"
import { SplashScreen, Stack } from "expo-router"
import { StatusBar } from "expo-status-bar"
import { useEffect, useMemo } from "react"
import { useUnistyles } from "react-native-unistyles"
import { ErrorIndicator } from "@/components/common/ErrorIndicator"
import { LoadingIndicator } from "@/components/common/LoadingIndicator"
import { IS_NOTIFICATION_STREAM_ENABLED } from "@/constants/features"
import { useAuth } from "@/contexts/auth"
import { useOnboardingStatus } from "@/hooks/queries/onboarding/use-onboarding-status"
import { meOptions } from "@/hooks/queries/user/use-me"
import { useNotificationStream } from "@/hooks/use-notification-stream"
import { useRestTimerNotifications } from "@/hooks/use-rest-timer-notifications"
import { useSession } from "@/stores/session"
import { isIncompleteOnboardingError } from "@/utils/is-incomplete-onboarding-error"

export const RootStack = () => {
  const {
    theme: { colors, scheme },
  } = useUnistyles()

  const { tokens } = useSession()
  const { isRestoring } = useAuth()
  const me = useQuery({ ...meOptions(), enabled: tokens !== null })

  const onboardingStatus = useOnboardingStatus(tokens !== null)

  const isSignedIn = tokens !== null
  const isOnboardingIncomplete = me.isError && isIncompleteOnboardingError(me.error)
  const isAuthenticated = isSignedIn && (me.isSuccess || isOnboardingIncomplete)
  const onboarded = !!me.data?.hasCompletedOnboarding
  const isLoading = isRestoring || (isSignedIn && me.isPending)

  useNotificationStream(IS_NOTIFICATION_STREAM_ENABLED && isAuthenticated && onboarded)
  useRestTimerNotifications()

  useEffect(() => {
    if (!isLoading) {
      SplashScreen.hideAsync()
    }
  }, [isLoading])

  const statusBarStyle = useMemo(() => {
    return scheme === "dark" ? "light" : "dark"
  }, [scheme])

  if (isLoading) {
    return <LoadingIndicator />
  }

  if (isSignedIn && me.isError && !isOnboardingIncomplete) {
    return <ErrorIndicator errorMessage={me.error.message} refetchFn={me.refetch} />
  }

  if (tokens !== null && onboardingStatus.isError) {
    return <ErrorIndicator errorMessage={onboardingStatus.error.message} refetchFn={onboardingStatus.refetch} />
  }

  return (
    <>
      <StatusBar style={statusBarStyle} />

      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.surface.background } }}>
        {/* Sem redirectTo, o router cai no primeiro filho acessível da raiz (o grupo (auth) sem index ou o
            +not-found), e quem acaba de sair vai para a tela de 404. */}
        {/* Aberta por deep link do e-mail de recuperação; acessível com ou sem sessão. */}
        <Stack.Screen name="reset-password" />

        <Stack.Protected guard={tokens === null} redirectTo={onboarded ? "/" : "/onboarding"}>
          <Stack.Screen name="(auth)" />
        </Stack.Protected>

        <Stack.Protected guard={isAuthenticated && !onboarded} redirectTo={isSignedIn ? "/" : "/welcome"}>
          <Stack.Screen name="(onboarding)" />
        </Stack.Protected>

        <Stack.Protected guard={isAuthenticated && onboarded} redirectTo={isSignedIn ? "/onboarding" : "/welcome"}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="diet/new" />
          <Stack.Screen name="diet/edit" />
          <Stack.Screen name="diet/history" />
          <Stack.Screen name="diet/[id]" />
          <Stack.Screen name="workout/new" />
          <Stack.Screen name="workout/edit" />
          <Stack.Screen name="workout/plans/index" />
          <Stack.Screen name="workout/plans/[id]" />
          <Stack.Screen name="workout/execute" />
          <Stack.Screen name="workout/session/[id]" />
          <Stack.Screen name="workout/history" />
        </Stack.Protected>
      </Stack>
    </>
  )
}
