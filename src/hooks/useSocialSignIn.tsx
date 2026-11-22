import {
  isErrorWithCode,
  statusCodes,
} from "@react-native-google-signin/google-signin"
import { useEffect, useState } from "react"
import { Platform } from "react-native"
import { ApiError } from "@/api/errors"
import { IS_SOCIAL_AUTH_ENABLED } from "@/constants/features"
import { SOCIAL_SIGN_IN_COPY } from "@/copies/screens/social-sign-in"
import { toast } from "@/lib/toast"
import { authService } from "@/services/auth-service"
import { socialSignInService } from "@/services/social-sign-in-service"
import type { SocialProvider } from "@/types/social-sign-in"

const isSocialSignInEnabled = IS_SOCIAL_AUTH_ENABLED && Platform.OS !== "web"

const requestCredential = (provider: SocialProvider) => {
  if (provider === "APPLE") {
    return socialSignInService.signInWithApple()
  }
  return socialSignInService.signInWithGoogle()
}

const GOOGLE_DEVELOPER_ERROR_CODE = "10"

const GOOGLE_NETWORK_ERROR_CODE = "7"

const resolveErrorMessage = (error: unknown) => {
  if (error instanceof ApiError) {
    return error.message
  }

  if (!isErrorWithCode(error)) {
    return SOCIAL_SIGN_IN_COPY.genericError
  }

  switch (error.code) {
    case statusCodes.PLAY_SERVICES_NOT_AVAILABLE:
      return SOCIAL_SIGN_IN_COPY.playServicesUnavailable
    case statusCodes.IN_PROGRESS:
      return SOCIAL_SIGN_IN_COPY.inProgress
    case GOOGLE_DEVELOPER_ERROR_CODE:
      return SOCIAL_SIGN_IN_COPY.googleMisconfigured
    case GOOGLE_NETWORK_ERROR_CODE:
      return SOCIAL_SIGN_IN_COPY.networkError
    default:
      return SOCIAL_SIGN_IN_COPY.errorWithCode(String(error.code))
  }
}

const useSocialSignIn = () => {
  const [loadingProvider, setLoadingProvider] = useState<SocialProvider | null>(
    null,
  )
  const [isAppleAvailable, setIsAppleAvailable] = useState(false)

  useEffect(() => {
    if (!isSocialSignInEnabled) {
      return
    }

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
    if (loadingProvider) {
      return
    }

    try {
      setLoadingProvider(provider)

      const credential = await requestCredential(provider)

      if (!credential) {
        return
      }

      await authService.signinWithSocialProvider(credential)
    } catch (error) {
      toast.error(resolveErrorMessage(error))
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
