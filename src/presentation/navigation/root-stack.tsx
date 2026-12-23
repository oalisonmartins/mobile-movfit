import { SplashScreen, Stack } from "expo-router"
import { StatusBar } from "expo-status-bar"
import { useEffect } from "react"
import { useUnistyles } from "react-native-unistyles"
import { isIncompleteOnboardingError } from "@/application/helpers/api/is-incomplete-onboarding-error"
import { useGetSessionUser } from "@/application/hooks/data/user/use-get-session-user"
import { useSession } from "@/application/stores/session"
import { useClimateLocationSync } from "@/presentation/hooks/use-climate-location-sync"
import { useRestTimerNotifications } from "@/presentation/hooks/use-rest-timer-notifications"
import { useRestoreSession } from "@/presentation/hooks/use-restore-session"
import { useStepCountSync } from "@/presentation/hooks/use-step-count-sync"
import { useWorkoutSessionSync } from "@/presentation/hooks/use-workout-session-sync"
import { ErrorIndicator } from "@/shared/components/error-indicator"
import { LoadingIndicator } from "@/shared/components/loading-indicator"

export function RootStack() {
  const {
    theme: { colors, scheme },
  } = useUnistyles()

  const tokens = useSession(({ state }) => {
    return state.tokens
  })
  const { isRestoring, restoreFailed, retryRestore } = useRestoreSession()
  const me = useGetSessionUser(
    !isRestoring && !restoreFailed && tokens !== null,
  )

  const isSignedIn = tokens !== null
  const isOnboardingIncomplete =
    me.isError && isIncompleteOnboardingError(me.error)
  const hasMe = me.data !== undefined
  const isAuthenticated = isSignedIn && (hasMe || isOnboardingIncomplete)
  const onboarded = !!me.data?.hasCompletedOnboarding
  const isLoading =
    isRestoring || (!restoreFailed && isSignedIn && me.isPending)

  const canSync = !isRestoring && !restoreFailed && isAuthenticated && onboarded

  useRestTimerNotifications()
  useWorkoutSessionSync(canSync)
  useStepCountSync(canSync)
  useClimateLocationSync({
    enabled: canSync,
    userId: me.data?.id,
  })

  useEffect(() => {
    if (!isLoading) {
      SplashScreen.hideAsync()
    }
  }, [isLoading])

  const statusBarStyle = scheme === "dark" ? "light" : "dark"

  if (isLoading) {
    return <LoadingIndicator />
  }

  if (restoreFailed) {
    return (
      <ErrorIndicator
        errorMessage="Não foi possível restaurar sua sessão. Tente novamente."
        refetchFn={retryRestore}
      />
    )
  }

  if (isSignedIn && me.isError && !hasMe && !isOnboardingIncomplete) {
    return (
      <ErrorIndicator errorMessage={me.error.message} refetchFn={me.refetch} />
    )
  }

  return (
    <>
      <StatusBar style={statusBarStyle} />

      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.surface.background },
        }}
      >
        <Stack.Screen name="reset-password/index" />

        <Stack.Protected
          guard={tokens === null}
          redirectTo={onboarded ? "/" : "/onboarding"}
        >
          <Stack.Screen name="(auth)" />
        </Stack.Protected>

        <Stack.Protected
          guard={isAuthenticated && !onboarded}
          redirectTo={isSignedIn ? "/" : "/welcome"}
        >
          <Stack.Screen name="onboarding/index" />
        </Stack.Protected>

        <Stack.Protected
          guard={isAuthenticated && onboarded}
          redirectTo={isSignedIn ? "/onboarding" : "/welcome"}
        >
          <Stack.Screen name="(panel)" />
          <Stack.Screen name="hydration/index" />
          <Stack.Screen name="notifications/index" />
          <Stack.Screen name="weekly-summary/index" />
          <Stack.Screen name="profile" />
          <Stack.Screen name="diets" />
          <Stack.Screen name="recipes" />
          <Stack.Screen name="workout" />
          <Stack.Screen name="progress/new-measurement/index" />
        </Stack.Protected>
      </Stack>
    </>
  )
}
