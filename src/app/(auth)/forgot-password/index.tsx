import useForgotPassword from "@/hooks/useForgotPassword"
import { ForgotPasswordScreen } from "@/screens/forgot-password"

const ForgotPasswordContainer = () => {
  const {
    sentEmail,
    control,
    isSubmitting,
    handleSubmit,
    sendLink,
    resendLink,
    backToSignin,
  } = useForgotPassword()

  return (
    <ForgotPasswordScreen
      sentEmail={sentEmail}
      control={control}
      isSubmitting={isSubmitting}
      handleSubmit={handleSubmit}
      sendLink={sendLink}
      resendLink={resendLink}
      backToSignin={backToSignin}
    />
  )
}

export default ForgotPasswordContainer
