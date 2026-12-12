import useChangePassword from "@/presentation/hooks/screens/use-change-password"
import { ChangePasswordScreen } from "@/presentation/screens/change-password"

const ChangePasswordContainer = () => {
  const changePassword = useChangePassword()

  return <ChangePasswordScreen {...changePassword} />
}

export default ChangePasswordContainer
