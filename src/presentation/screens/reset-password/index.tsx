import { Dispatch, SetStateAction } from "react"
import { Control, UseFormHandleSubmit } from "react-hook-form"
import { sizes, spacing } from "@/constants/theme"
import { Auth } from "@/presentation/components/screens/auth"
import { Button } from "@/presentation/components/shared/button"
import { ControlledPasswordInput } from "@/presentation/components/shared/input"
import { RESET_PASSWORD_COPY } from "@/presentation/copies/screens/reset-password"
import { ResetPasswordSchema } from "@/presentation/schemas/auth"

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

export const ResetPasswordScreen = ({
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
}: ResetPasswordScreenProps) => {
  if (isLinkInvalid) {
    return (
      <Auth.Root>
        <Auth.Navigation onClose={backToSignin} />

        <Auth.ResultMessage.Root tone="warning">
          <Auth.ResultMessage.Halo icon="link" />
          <Auth.ResultMessage.Texts
            title={RESET_PASSWORD_COPY.invalidTitle}
            message={RESET_PASSWORD_COPY.invalidMessage}
          />
        </Auth.ResultMessage.Root>

        <Auth.Footer>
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
        </Auth.Footer>
      </Auth.Root>
    )
  }

  return (
    <Auth.Root
      keyboardBottomOffset={
        sizes.input.height / 2 + spacing[4] + passwordRulesHeight + spacing[4]
      }
    >
      <Auth.Header
        icon="lock"
        title={RESET_PASSWORD_COPY.title}
        subtitle={RESET_PASSWORD_COPY.subtitle}
        onClose={backToSignin}
      />

      <Auth.Panel>
        <Auth.Form>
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

          <Auth.PasswordRules
            password={newPassword}
            onLayout={({ nativeEvent }) =>
              setPasswordRulesHeight(nativeEvent.layout.height)
            }
          />
        </Auth.Form>

        <Button
          label={RESET_PASSWORD_COPY.submit}
          size="lg"
          isFullWidth
          isLoading={isSubmitting}
          onPress={handleSubmit(onSubmit)}
        />
      </Auth.Panel>
    </Auth.Root>
  )
}
