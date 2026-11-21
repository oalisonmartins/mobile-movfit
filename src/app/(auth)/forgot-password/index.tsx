import useForgotPassword from "@/hooks/useForgotPassword"
import { ForgotPasswordScreen } from "@/screens/forgot-password"

const ForgotPasswordContainer = () => {
  const forgotPassword = useForgotPassword()

  return <ForgotPasswordScreen {...forgotPassword} />
}

export default ForgotPasswordContainer
