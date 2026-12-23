import { Dispatch, SetStateAction } from "react"
import { Control, UseFormHandleSubmit, UseFormSetFocus } from "react-hook-form"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { AuthContainer } from "@/presentation/components/screens/auth/auth-container"
import { AuthForm } from "@/presentation/components/screens/auth/auth-form"
import { AuthHeader } from "@/presentation/components/screens/auth/auth-header"
import { AuthPanel } from "@/presentation/components/screens/auth/auth-panel"
import { PasswordRules } from "@/presentation/components/screens/auth/password-rules"
import { SignUpFields } from "@/presentation/components/screens/auth/sign-up-fields"
import { SocialButtons } from "@/presentation/components/screens/auth/social-buttons"
import { SwitchLink } from "@/presentation/components/screens/auth/switch-link"
import { TermsNotice } from "@/presentation/components/screens/auth/terms-notice"
import { SIGNUP_COPY } from "@/presentation/copies/screens/signup"
import { UseSocialSignInReturn } from "@/presentation/hooks/auth/use-social-sign-in"
import { SignUpSchema } from "@/presentation/schemas/auth"
import { Button } from "@/shared/components/button"
import { sizes, spacing } from "@/shared/theme"

interface SignUpScreenProps {
  socialSignIn: UseSocialSignInReturn
  control: Control<SignUpSchema>
  password: string
  passwordRulesHeight: number
  hasPendingPasswordRule: boolean
  isSubmitting: boolean
  setFocus: UseFormSetFocus<SignUpSchema>
  handleSubmit: UseFormHandleSubmit<SignUpSchema>
  setPasswordRulesHeight: Dispatch<SetStateAction<number>>
  handleSignUp: (data: SignUpSchema) => Promise<void>
}

export function SignUpScreen({
  control,
  password,
  passwordRulesHeight,
  hasPendingPasswordRule,
  isSubmitting,
  socialSignIn,
  handleSubmit,
  handleSignUp,
  setFocus,
  setPasswordRulesHeight,
}: SignUpScreenProps) {
  const insets = useSafeAreaInsets()

  const { height: inputHeight } = sizes.input

  const keyboardBottomOffset =
    inputHeight / 2 + spacing[4] + passwordRulesHeight + spacing[4]

  return (
    <AuthContainer insets={insets} keyboardBottomOffset={keyboardBottomOffset}>
      <AuthHeader title={SIGNUP_COPY.title} subtitle={SIGNUP_COPY.subtitle} />

      <AuthPanel insets={insets}>
        {socialSignIn.isSocialSignInEnabled && (
          <SocialButtons socialSignIn={socialSignIn} />
        )}
        <AuthForm>
          <SignUpFields control={control} setFocus={setFocus} />
          <PasswordRules
            password={password}
            onLayout={({ nativeEvent }) => {
              setPasswordRulesHeight(nativeEvent.layout.height)
            }}
          />
        </AuthForm>

        <Button
          label={SIGNUP_COPY.submit}
          size="lg"
          isFullWidth
          isDisabled={hasPendingPasswordRule}
          isLoading={isSubmitting}
          onPress={handleSubmit(handleSignUp)}
        />

        <TermsNotice
          prefix={SIGNUP_COPY.termsPrefix}
          termsOfUse={SIGNUP_COPY.termsOfUse}
          connector={SIGNUP_COPY.termsConnector}
          privacyPolicy={SIGNUP_COPY.privacyPolicy}
          suffix={SIGNUP_COPY.termsSuffix}
        />

        <SwitchLink
          label={SIGNUP_COPY.switchLabel}
          action={SIGNUP_COPY.switchAction}
          href="/(auth)/sign-in"
        />
      </AuthPanel>
    </AuthContainer>
  )
}
