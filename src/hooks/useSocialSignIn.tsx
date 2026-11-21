import { useEffect, useState } from "react"
import { Platform } from "react-native"
import { toast } from "sonner-native"
import { ApiError } from "@/api/errors"
import { IS_SOCIAL_AUTH_ENABLED } from "@/constants/features"
import { SOCIAL_SIGN_IN_COPY } from "@/copies/screens/social-sign-in"
import { authService } from "@/services/auth-service"
import { socialSignInService } from "@/services/social-sign-in-service"
import type { SocialProvider } from "@/types/social-sign-in"

const isSocialSignInEnabled = IS_SOCIAL_AUTH_ENABLED && Platform.OS !== "web"

const requestCredential = (provider: SocialProvider) =>
  provider === "APPLE"
    ? socialSignInService.signInWithApple()
    : socialSignInService.signInWithGoogle()

const useSocialSignIn = () => {
  const [loadingProvider, setLoadingProvider] = useState<SocialProvider | null>(
    null,
  )
  const [isAppleAvailable, setIsAppleAvailable] = useState(false)

  useEffect(() => {
    if (!isSocialSignInEnabled) return

    let isActive = true

    const checkAppleAvailability = async () => {
      const isAvailable = await socialSignInService.isAppleSignInAvailable()

      if (isActive) {
        setIsAppleAvailable(isAvailable)
      }
    }

    checkAppleAvailability()

    return () => {
      isActive = false
    }
  }, [])

  const signInWithProvider = async (provider: SocialProvider) => {
    if (loadingProvider) return

    setLoadingProvider(provider)

    try {
      const credential = await requestCredential(provider)

      if (!credential) return

      await authService.signinWithSocialProvider(credential)
    } catch (error) {
      toast.error(
        error instanceof ApiError
          ? error.message
          : SOCIAL_SIGN_IN_COPY.genericError,
      )
    } finally {
      setLoadingProvider(null)
    }
  }

  return {
    isSocialSignInEnabled,
    isAppleAvailable,
    loadingProvider,
    signInWithProvider,
  }
}

export type SocialSignInState = ReturnType<typeof useSocialSignIn>

export default useSocialSignIn
