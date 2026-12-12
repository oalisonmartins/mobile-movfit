import useResetPassword from "@/presentation/hooks/screens/use-reset-password"
import { ResetPasswordScreen } from "@/presentation/screens/reset-password"

const ResetPasswordContainer = () => {
  const resetPassword = useResetPassword()

  return <ResetPasswordScreen {...resetPassword} />
}

export default ResetPasswordContainer
