import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { SOCIAL_SIGN_IN_COPY } from "@/presentation/copies/screens/social-sign-in"
import type { UseSocialSignInReturn } from "@/presentation/hooks/auth/use-social-sign-in"
import { spacing } from "@/shared/theme"
import { AuthDivider } from "./auth-divider"
import { SocialSignInButton } from "./social-sign-in-button"

interface SocialButtonsProps {
  socialSignIn: UseSocialSignInReturn
}

export function SocialButtons({ socialSignIn }: SocialButtonsProps) {
  const { isAppleAvailable, loadingProvider } = socialSignIn

  const isBusy = loadingProvider !== null
  const isLoadingAppleSignIn = loadingProvider === "APPLE"
  const isLoadingGoogleSignIn = loadingProvider === "GOOGLE"

  function signInWithApple() {
    socialSignIn.signInWithProvider("APPLE")
  }

  function signInWithGoogle() {
    socialSignIn.signInWithProvider("GOOGLE")
  }

  return (
    <View style={styles.container}>
      <View style={styles.buttons}>
        {isAppleAvailable && (
          <SocialSignInButton
            provider="APPLE"
            label={SOCIAL_SIGN_IN_COPY.apple}
            isLoading={isLoadingAppleSignIn}
            isDisabled={isBusy}
            onPress={signInWithApple}
          />
        )}

        <SocialSignInButton
          provider="GOOGLE"
          label={SOCIAL_SIGN_IN_COPY.google}
          isLoading={isLoadingGoogleSignIn}
          isDisabled={isBusy}
          onPress={signInWithGoogle}
        />
      </View>

      <AuthDivider label={SOCIAL_SIGN_IN_COPY.divider} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: spacing[4],
  },
  buttons: {
    gap: spacing[2.5],
  },
})
