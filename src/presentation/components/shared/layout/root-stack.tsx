import { useQuery } from "@tanstack/react-query"
import { SplashScreen, Stack } from "expo-router"
import { StatusBar } from "expo-status-bar"
import { useEffect, useMemo } from "react"
import { useUnistyles } from "react-native-unistyles"
import { ErrorIndicator } from "@/presentation/components/shared/error-indicator"
import { LoadingIndicator } from "@/presentation/components/shared/loading-indicator"
import { meOptions } from "@/presentation/hooks/data/user/use-me"
import { useClimateLocationSync } from "@/presentation/hooks/use-climate-location-sync"
import { useRestTimerNotifications } from "@/presentation/hooks/use-rest-timer-notifications"
import useRestoreSession from "@/presentation/hooks/use-restore-session"
import { useStepCountSync } from "@/presentation/hooks/use-step-count-sync"
import { useWorkoutSessionSync } from "@/presentation/hooks/use-workout-session-sync"
import { useSession } from "@/presentation/stores/session"
import { isIncompleteOnboardingError } from "@/utils/api/is-incomplete-onboarding-error"

export const RootStack = () => {
  const {
    theme: { colors, scheme },
  } = useUnistyles()

  const tokens = useSession(({ state }) => state.tokens)
  const { isRestoring } = useRestoreSession()
  const me = useQuery({ ...meOptions(), enabled: tokens !== null })

  const isSignedIn = tokens !== null
  const isOnboardingIncomplete =
    me.isError && isIncompleteOnboardingError(me.error)
  const hasMe = me.data !== undefined
  const isAuthenticated = isSignedIn && (hasMe || isOnboardingIncomplete)
  const onboarded = !!me.data?.hasCompletedOnboarding
  const isLoading = isRestoring || (isSignedIn && me.isPending)

  const canSync = !isRestoring && isAuthenticated && onboarded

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

  const statusBarStyle = useMemo(() => {
    return scheme === "dark" ? "light" : "dark"
  }, [scheme])

  if (isLoading) {
    return <LoadingIndicator />
  }

  // A failed refetch keeps the cached user on screen; only a first load failure blocks.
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
          <Stack.Screen name="onboarding" />
        </Stack.Protected>

        <Stack.Protected
          guard={isAuthenticated && onboarded}
          redirectTo={isSignedIn ? "/onboarding" : "/welcome"}
        >
          <Stack.Screen name="(panel)" />

          <Stack.Screen name="hydration/index" />

          <Stack.Screen name="notifications/index" />

          <Stack.Screen name="weekly-summary/index" />

          <Stack.Screen name="profile/index" />

          <Stack.Screen name="profile/preferences/index" />

          <Stack.Screen name="profile/preferences/[section]" />

          <Stack.Screen name="profile/subscription" />

          <Stack.Screen name="profile/settings" />

          <Stack.Screen name="profile/change-password" />

          <Stack.Screen name="profile/health" />

          <Stack.Screen name="profile/precision" />

          <Stack.Screen name="profile/target" />

          <Stack.Screen name="diet/new" />

          <Stack.Screen name="diet/edit" />

          <Stack.Screen name="diet/history" />

          <Stack.Screen name="diet/[id]" />

          <Stack.Screen name="diet/add-food/index" />

          <Stack.Screen name="diet/scanner/index" />

          <Stack.Screen name="recipes/[id]/index" />

          <Stack.Screen name="recipes/[id]/edit" />

          <Stack.Screen name="recipes/new/index" />

          <Stack.Screen name="workout/generate" />

          <Stack.Screen name="workout/editor/index" />

          <Stack.Screen name="workout/editor/day/[weekDay]" />

          <Stack.Screen name="workout/editor/exercises" />

          <Stack.Screen name="workout/editor/exercise/[exerciseKey]" />

          <Stack.Screen name="workout/plans/index" />

          <Stack.Screen name="workout/plans/[id]" />

          <Stack.Screen name="workout/execute" />

          <Stack.Screen name="workout/session/[id]/index" />

          <Stack.Screen name="workout/session/[id]/share" />

          <Stack.Screen name="workout/history" />

          <Stack.Screen name="workout/day/[id]" />

          <Stack.Screen name="progress/new-measurement" />
        </Stack.Protected>
      </Stack>
    </>
  )
}
