import { Link } from "expo-router"
import type {
  Control,
  UseFormHandleSubmit,
  UseFormSetFocus,
} from "react-hook-form"
import { StyleSheet } from "react-native"
import { Auth } from "@/components/screens/auth"
import { CredentialErrorBanner } from "@/components/screens/auth/credential-error-banner"
import { Button } from "@/components/shared/button"
import { Text } from "@/components/shared/text"
import { spacing } from "@/constants/theme"
import { SIGNIN_COPY } from "@/copies/screens/signin"
import type { SocialSignInState } from "@/hooks/use-social-sign-in"
import type { SigninSchema } from "@/schemas/auth"

interface SigninScreenProps {
  socialSignIn: SocialSignInState
  isSubmitting: boolean
  hasCredentialError: boolean
  control: Control<SigninSchema>
  onSubmit: (data: SigninSchema) => Promise<void>
  handleSubmit: UseFormHandleSubmit<SigninSchema>
  setFocus: UseFormSetFocus<SigninSchema>
}

export const SigninScreen = ({
  isSubmitting,
  hasCredentialError,
  control,
  onSubmit,
  handleSubmit,
  setFocus,
  socialSignIn,
}: SigninScreenProps) => {
  return (
    <Auth.Root>
      <Auth.Header title={SIGNIN_COPY.title} subtitle={SIGNIN_COPY.subtitle} />

      <Auth.Panel>
        <Auth.SocialButtons socialSignIn={socialSignIn} />

        {hasCredentialError ? (
          <CredentialErrorBanner message={SIGNIN_COPY.credentialError} />
        ) : null}

        <Auth.Form>
          <Auth.SigninFields control={control} setFocus={setFocus} />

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
        </Auth.Form>

        <Button
          label={SIGNIN_COPY.submit}
          size="lg"
          isFullWidth
          isLoading={isSubmitting}
          onPress={handleSubmit(onSubmit)}
        />

        <Auth.SwitchLink
          label={SIGNIN_COPY.switchLabel}
          action={SIGNIN_COPY.switchAction}
          href="/(auth)/signup"
        />
      </Auth.Panel>
    </Auth.Root>
  )
}

const styles = StyleSheet.create({
  forgotPassword: {
    alignSelf: "flex-end",
    paddingVertical: spacing[1.5],
    paddingHorizontal: spacing[1],
  },
})
