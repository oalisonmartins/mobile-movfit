import { useEffect, useState } from "react"
import { Platform } from "react-native"
import { IS_SOCIAL_AUTH_ENABLED } from "@/application/constants/features"
import { authController } from "@/application/controllers/auth-controller"
import type { SocialProvider } from "@/shared/contracts/social-sign-in"
import { toast } from "@/shared/lib/toast"
import { resolveSocialSignInErrorMessage } from "../../helpers/resolve-social-sign-in-error-message"

export type UseSocialSignInReturn = ReturnType<typeof useSocialSignIn>

export function useSocialSignIn() {
  const [loadingProvider, setLoadingProvider] = useState<SocialProvider | null>(
    null,
  )
  const [isAppleAvailable, setIsAppleAvailable] = useState(false)

  const isSocialSignInEnabled = IS_SOCIAL_AUTH_ENABLED && Platform.OS !== "web"

  useEffect(() => {
    if (!isSocialSignInEnabled) {
      return
    }

    let isActive = true

    async function checkAppleAvailability() {
      const isAvailable = await authController.isAppleSignInAvailable()

      if (isActive) {
        setIsAppleAvailable(isAvailable)
      }
    }

    checkAppleAvailability()

    return () => {
      isActive = false
    }
  }, [isSocialSignInEnabled])

  async function signInWithProvider(provider: SocialProvider) {
    if (loadingProvider) {
      return
    }

    setLoadingProvider(provider)

    try {
      await authController.socialSignIn(provider)
    } catch (error) {
      toast.error(resolveSocialSignInErrorMessage(error))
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
