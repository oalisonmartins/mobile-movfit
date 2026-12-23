import { Control, UseFormHandleSubmit } from "react-hook-form"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { FORGOT_PASSWORD_COPY } from "@/presentation/copies/screens/forgot-password"
import { ForgotPasswordSchema } from "@/presentation/schemas/auth"
import { Button } from "@/shared/components/button"
import { AuthContainer } from "../auth-container"
import { AuthForm } from "../auth-form"
import { AuthHeader } from "../auth-header"
import { AuthPanel } from "../auth-panel"
import { SwitchLink } from "../switch-link"
import { ForgotPasswordFields } from "./forgot-password-fields"

interface ForgotPasswordFormProps {
  control: Control<ForgotPasswordSchema>
  isSubmitting: boolean
  handleSubmit: UseFormHandleSubmit<ForgotPasswordSchema>
  sendLink: (data: ForgotPasswordSchema) => Promise<boolean>
}

export function ForgotPasswordForm({
  control,
  isSubmitting,
  handleSubmit,
  sendLink,
}: ForgotPasswordFormProps) {
  const insets = useSafeAreaInsets()

  return (
    <AuthContainer insets={insets}>
      <AuthHeader
        icon="key"
        title={FORGOT_PASSWORD_COPY.title}
        subtitle={FORGOT_PASSWORD_COPY.subtitle}
      />

      <AuthPanel insets={insets}>
        <AuthForm>
          <ForgotPasswordFields control={control} />
          <Button
            label={FORGOT_PASSWORD_COPY.submit}
            size="lg"
            isFullWidth
            isLoading={isSubmitting}
            onPress={handleSubmit(sendLink)}
          />
        </AuthForm>

        <SwitchLink
          label={FORGOT_PASSWORD_COPY.switchLabel}
          action={FORGOT_PASSWORD_COPY.switchAction}
          href="/(auth)/sign-in"
        />
      </AuthPanel>
    </AuthContainer>
  )
}
