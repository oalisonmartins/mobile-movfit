import { Control, UseFormHandleSubmit } from "react-hook-form"
import { ForgotPasswordEmailSent } from "@/presentation/components/screens/auth/forgot-password/forgot-password-email-sent"
import { ForgotPasswordForm } from "@/presentation/components/screens/auth/forgot-password/forgot-password-form"
import { ForgotPasswordSchema } from "@/presentation/schemas/auth"

interface ForgotPasswordScreenProps {
  handleSubmit: UseFormHandleSubmit<ForgotPasswordSchema>
  control: Control<ForgotPasswordSchema>
  sentEmail: string | null
  isSubmitting: boolean
  sendLink: (data: ForgotPasswordSchema) => Promise<boolean>
  resendLink: () => Promise<void>
  correctEmail: () => void
  backToSignIn: () => void
}

export function ForgotPasswordScreen({
  sentEmail,
  control,
  isSubmitting,
  handleSubmit,
  sendLink,
  resendLink,
  correctEmail,
  backToSignIn,
}: ForgotPasswordScreenProps) {
  if (sentEmail) {
    return (
      <ForgotPasswordEmailSent
        sentEmail={sentEmail}
        isSubmitting={isSubmitting}
        backToSignIn={backToSignIn}
        onCorrect={correctEmail}
        resendLink={resendLink}
      />
    )
  }

  return (
    <ForgotPasswordForm
      control={control}
      handleSubmit={handleSubmit}
      isSubmitting={isSubmitting}
      sendLink={sendLink}
    />
  )
}
