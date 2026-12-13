import { Dispatch, SetStateAction } from "react"
import { Control, UseFormHandleSubmit, UseFormSetFocus } from "react-hook-form"
import { sizes, spacing } from "@/constants/theme"
import { Auth } from "@/presentation/components/screens/auth"
import { Button } from "@/presentation/components/shared/button"
import { SIGNUP_COPY } from "@/presentation/copies/screens/signup"
import type { SocialSignInState } from "@/presentation/hooks/use-social-sign-in"
import { SignupSchema } from "@/presentation/schemas/auth"

interface SignupScreenProps {
  socialSignIn: SocialSignInState
  control: Control<SignupSchema>
  password: string
  passwordRulesHeight: number
  hasPendingPasswordRule: boolean
  isSubmitting: boolean
  setFocus: UseFormSetFocus<SignupSchema>
  onSubmit: (data: SignupSchema) => Promise<void>
  handleSubmit: UseFormHandleSubmit<SignupSchema>
  setPasswordRulesHeight: Dispatch<SetStateAction<number>>
}

export const SignupScreen = ({
  control,
  password,
  passwordRulesHeight,
  hasPendingPasswordRule,
  isSubmitting,
  handleSubmit,
  onSubmit,
  setFocus,
  setPasswordRulesHeight,
  socialSignIn,
}: SignupScreenProps) => {
  return (
    <Auth.Root
      keyboardBottomOffset={
        sizes.input.height / 2 + spacing[4] + passwordRulesHeight + spacing[4]
      }
    >
      <Auth.Header title={SIGNUP_COPY.title} subtitle={SIGNUP_COPY.subtitle} />

      <Auth.Panel>
        <Auth.SocialButtons socialSignIn={socialSignIn} />

        <Auth.Form>
          <Auth.SignupFields control={control} setFocus={setFocus} />

          <Auth.PasswordRules
            password={password}
            onLayout={({ nativeEvent }) =>
              setPasswordRulesHeight(nativeEvent.layout.height)
            }
          />
        </Auth.Form>

        <Button
          label={SIGNUP_COPY.submit}
          size="lg"
          isFullWidth
          isDisabled={hasPendingPasswordRule}
          isLoading={isSubmitting}
          onPress={handleSubmit(onSubmit)}
        />

        <Auth.TermsNotice
          prefix={SIGNUP_COPY.termsPrefix}
          termsOfUse={SIGNUP_COPY.termsOfUse}
          connector={SIGNUP_COPY.termsConnector}
          privacyPolicy={SIGNUP_COPY.privacyPolicy}
          suffix={SIGNUP_COPY.termsSuffix}
        />

        <Auth.SwitchLink
          label={SIGNUP_COPY.switchLabel}
          action={SIGNUP_COPY.switchAction}
          href="/(auth)/signin"
        />
      </Auth.Panel>
    </Auth.Root>
  )
}
