import useResetPassword from "@/hooks/screens/use-reset-password"
import { ResetPasswordScreen } from "@/screens/reset-password"

const ResetPasswordContainer = () => {
  const resetPassword = useResetPassword()

  return <ResetPasswordScreen {...resetPassword} />
}

export default ResetPasswordContainer
