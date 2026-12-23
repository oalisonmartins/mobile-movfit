import { useResetPassword } from "@/presentation/hooks/screens/auth"
import { ResetPasswordScreen } from "@/presentation/screens/auth/reset-password"

export default function ResetPasswordContainer() {
  const resetPassword = useResetPassword()
  return <ResetPasswordScreen {...resetPassword} />
}
