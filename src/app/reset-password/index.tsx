import useResetPassword from "@/hooks/useResetPassword"
import { ResetPasswordScreen } from "@/screens/reset-password"

const ResetPasswordContainer = () => {
  const resetPassword = useResetPassword()

  return <ResetPasswordScreen {...resetPassword} />
}

export default ResetPasswordContainer
