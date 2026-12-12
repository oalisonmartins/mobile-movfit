import useForgotPassword from "@/presentation/hooks/screens/use-forgot-password"
import { ForgotPasswordScreen } from "@/presentation/screens/forgot-password"

const ForgotPasswordContainer = () => {
  const forgotPassword = useForgotPassword()

  return <ForgotPasswordScreen {...forgotPassword} />
}

export default ForgotPasswordContainer
