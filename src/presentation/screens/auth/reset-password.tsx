import { Dispatch, SetStateAction } from "react"
import { Control, UseFormHandleSubmit } from "react-hook-form"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { AuthContainer } from "@/presentation/components/screens/auth/auth-container"
import { AuthFooter } from "@/presentation/components/screens/auth/auth-footer"
import { AuthForm } from "@/presentation/components/screens/auth/auth-form"
import { AuthHeader } from "@/presentation/components/screens/auth/auth-header"
import { AuthNavigation } from "@/presentation/components/screens/auth/auth-navigation"
import { AuthPanel } from "@/presentation/components/screens/auth/auth-panel"
import { AuthResultMessage } from "@/presentation/components/screens/auth/auth-result-message"
import { PasswordRules } from "@/presentation/components/screens/auth/password-rules"
import { RESET_PASSWORD_COPY } from "@/presentation/copies/screens/reset-password"
import { ResetPasswordSchema } from "@/presentation/schemas/auth"
import { Button } from "@/shared/components/button"
import { ControlledPasswordInput } from "@/shared/components/input"
import { sizes, spacing } from "@/shared/theme"

interface ResetPasswordScreenProps {
  isLinkInvalid: boolean
  control: Control<ResetPasswordSchema>
  newPassword: string
  passwordRulesHeight: number
  isSubmitting: boolean
  handleSubmit: UseFormHandleSubmit<ResetPasswordSchema>
  onSubmit: (data: ResetPasswordSchema) => Promise<void>
  setPasswordRulesHeight: Dispatch<SetStateAction<number>>
  requestNewLink: () => void
  backToSignin: () => void
}

export function ResetPasswordScreen({
  isLinkInvalid,
  control,
  newPassword,
  isSubmitting,
  passwordRulesHeight,
  handleSubmit,
  onSubmit,
  setPasswordRulesHeight,
  requestNewLink,
  backToSignin,
}: ResetPasswordScreenProps) {
  const insets = useSafeAreaInsets()
  const keyboardBottomOffset =
    sizes.input.height / 2 + spacing[4] + passwordRulesHeight + spacing[4]

  if (isLinkInvalid) {
    return (
      <AuthContainer insets={insets}>
        <AuthNavigation onClose={backToSignin} />

        <AuthResultMessage
          tone="warning"
          icon="link"
          title={RESET_PASSWORD_COPY.invalidTitle}
          message={RESET_PASSWORD_COPY.invalidMessage}
        />

        <AuthFooter>
          <Button
            label={RESET_PASSWORD_COPY.requestNewLink}
            size="lg"
            isFullWidth
            onPress={requestNewLink}
          />

          <Button
            label={RESET_PASSWORD_COPY.backToSignin}
            variant="quiet"
            size="lg"
            isFullWidth
            onPress={backToSignin}
          />
        </AuthFooter>
      </AuthContainer>
    )
  }

  return (
    <AuthContainer insets={insets} keyboardBottomOffset={keyboardBottomOffset}>
      <AuthHeader
        icon="lock"
        title={RESET_PASSWORD_COPY.title}
        subtitle={RESET_PASSWORD_COPY.subtitle}
        onClose={backToSignin}
      />

      <AuthPanel insets={insets}>
        <AuthForm>
          <ControlledPasswordInput
            control={control}
            name="newPassword"
            label={RESET_PASSWORD_COPY.passwordLabel}
            placeholder={RESET_PASSWORD_COPY.passwordPlaceholder}
            autoComplete="new-password"
            textContentType="newPassword"
            enterKeyHint="done"
            submitBehavior="blurAndSubmit"
          />

          <PasswordRules
            password={newPassword}
            onLayout={({ nativeEvent }) => {
              setPasswordRulesHeight(nativeEvent.layout.height)
            }}
          />
        </AuthForm>

        <Button
          label={RESET_PASSWORD_COPY.submit}
          size="lg"
          isFullWidth
          isLoading={isSubmitting}
          onPress={handleSubmit(onSubmit)}
        />
      </AuthPanel>
    </AuthContainer>
  )
}
