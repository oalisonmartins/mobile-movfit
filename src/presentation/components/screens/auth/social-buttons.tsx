import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { spacing } from "@/constants/theme"
import { SOCIAL_SIGN_IN_COPY } from "@/presentation/copies/screens/social-sign-in"
import type { SocialSignInState } from "@/presentation/hooks/use-social-sign-in"
import { AuthDivider } from "./auth-divider"
import { SocialSignInButton } from "./social-sign-in-button"

interface SocialButtonsProps {
  socialSignIn: SocialSignInState
}

export const SocialButtons = ({ socialSignIn }: SocialButtonsProps) => {
  const { isSocialSignInEnabled, isAppleAvailable, loadingProvider } =
    socialSignIn

  if (!isSocialSignInEnabled) {
    return null
  }

  const isBusy = loadingProvider !== null

  return (
    <View style={styles.container}>
      <View style={styles.buttons}>
        {isAppleAvailable && (
          <SocialSignInButton
            provider="APPLE"
            label={SOCIAL_SIGN_IN_COPY.apple}
            isLoading={loadingProvider === "APPLE"}
            isDisabled={isBusy}
            onPress={() => socialSignIn.signInWithProvider("APPLE")}
          />
        )}

        <SocialSignInButton
          provider="GOOGLE"
          label={SOCIAL_SIGN_IN_COPY.google}
          isLoading={loadingProvider === "GOOGLE"}
          isDisabled={isBusy}
          onPress={() => socialSignIn.signInWithProvider("GOOGLE")}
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
