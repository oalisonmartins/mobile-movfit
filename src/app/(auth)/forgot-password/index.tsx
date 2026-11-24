import useForgotPassword from "@/hooks/screens/use-forgot-password"
import { ForgotPasswordScreen } from "@/screens/forgot-password"

const ForgotPasswordContainer = () => {
  const forgotPassword = useForgotPassword()

  return <ForgotPasswordScreen {...forgotPassword} />
}

export default ForgotPasswordContainer
