import { useForgotPassword } from "@/presentation/hooks/screens/auth"
import { ForgotPasswordScreen } from "@/presentation/screens/auth/forgot-password"

export default function ForgotPasswordContainer() {
  const {
    control,
    backToSignIn,
    correctEmail,
    handleSubmit,
    isSubmitting,
    resendLink,
    sendLink,
    sentEmail,
  } = useForgotPassword()

  return (
    <ForgotPasswordScreen
      control={control}
      backToSignIn={backToSignIn}
      correctEmail={correctEmail}
      handleSubmit={handleSubmit}
      isSubmitting={isSubmitting}
      resendLink={resendLink}
      sendLink={sendLink}
      sentEmail={sentEmail}
    />
  )
}
