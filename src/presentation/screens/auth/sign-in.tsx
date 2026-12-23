import { Link } from "expo-router"
import type {
  Control,
  UseFormHandleSubmit,
  UseFormSetFocus,
} from "react-hook-form"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { StyleSheet } from "react-native-unistyles"
import { AuthContainer } from "@/presentation/components/screens/auth/auth-container"
import { AuthForm } from "@/presentation/components/screens/auth/auth-form"
import { AuthHeader } from "@/presentation/components/screens/auth/auth-header"
import { AuthPanel } from "@/presentation/components/screens/auth/auth-panel"
import { CredentialErrorBanner } from "@/presentation/components/screens/auth/credential-error-banner"
import { SignInFields } from "@/presentation/components/screens/auth/sign-in-fields"
import { SocialButtons } from "@/presentation/components/screens/auth/social-buttons"
import { SwitchLink } from "@/presentation/components/screens/auth/switch-link"
import { SIGNIN_COPY } from "@/presentation/copies/screens/signin"
import type { UseSocialSignInReturn } from "@/presentation/hooks/auth/use-social-sign-in"
import { SignInSchema } from "@/presentation/schemas/auth"
import { Button } from "@/shared/components/button"
import { Text } from "@/shared/components/text"

interface SignInScreenProps {
  socialSignIn: UseSocialSignInReturn
  isSubmitting: boolean
  hasCredentialError: boolean
  control: Control<SignInSchema>
  handleSignIn: (data: SignInSchema) => Promise<void>
  handleSubmit: UseFormHandleSubmit<SignInSchema>
  setFocus: UseFormSetFocus<SignInSchema>
}

export function SignInScreen({
  isSubmitting,
  hasCredentialError,
  control,
  socialSignIn,
  handleSignIn,
  handleSubmit,
  setFocus,
}: SignInScreenProps) {
  const { isSocialSignInEnabled } = socialSignIn
  const insets = useSafeAreaInsets()

  return (
    <AuthContainer insets={insets}>
      <AuthHeader title={SIGNIN_COPY.title} subtitle={SIGNIN_COPY.subtitle} />

      <AuthPanel insets={insets}>
        {isSocialSignInEnabled && <SocialButtons socialSignIn={socialSignIn} />}

        {hasCredentialError && (
          <CredentialErrorBanner message={SIGNIN_COPY.credentialError} />
        )}

        <AuthForm>
          <SignInFields control={control} setFocus={setFocus} />

          <Link href="/(auth)/forgot-password" asChild>
            <Text
              variant="bodyStrong"
              tone="brand"
              accessibilityRole="link"
              style={styles.forgotPassword}
            >
              {SIGNIN_COPY.forgotPassword}
            </Text>
          </Link>
        </AuthForm>

        <Button
          label={SIGNIN_COPY.submit}
          size="lg"
          isFullWidth
          isLoading={isSubmitting}
          onPress={handleSubmit(handleSignIn)}
        />

        <SwitchLink
          label={SIGNIN_COPY.switchLabel}
          action={SIGNIN_COPY.switchAction}
          href="/(auth)/sign-up"
        />
      </AuthPanel>
    </AuthContainer>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    forgotPassword: {
      alignSelf: "flex-end",
      paddingVertical: theme.spacing[3],
      paddingHorizontal: theme.spacing[1],
    },
  }
})
