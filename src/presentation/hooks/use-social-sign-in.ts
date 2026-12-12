import {
  isErrorWithCode,
  statusCodes,
} from "@react-native-google-signin/google-signin"
import { useEffect, useState } from "react"
import { Platform } from "react-native"
import { IS_SOCIAL_AUTH_ENABLED } from "@/constants/features"
import type { SocialProvider } from "@/domain/types/social-sign-in"
import { ApiError } from "@/infrastructure/http/errors/api-error"
import { isAppleSignInAvailable } from "@/infrastructure/http/helpers/is-apple-sign-in-available"
import { SocialSignInService } from "@/infrastructure/http/services/auth/social-sign-in-service"
import { toast } from "@/infrastructure/lib/toast"
import { SOCIAL_SIGN_IN_COPY } from "@/presentation/copies/screens/social-sign-in"

const isSocialSignInEnabled = IS_SOCIAL_AUTH_ENABLED && Platform.OS !== "web"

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
      const isAvailable = await isAppleSignInAvailable()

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

    setLoadingProvider(provider)

    const socialSignInService = new SocialSignInService()

    try {
      await socialSignInService.execute(provider)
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
