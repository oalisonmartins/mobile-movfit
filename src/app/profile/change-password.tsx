import useChangePassword from "@/hooks/useChangePassword"
import { ChangePasswordScreen } from "@/screens/change-password"

const ChangePasswordContainer = () => {
  const changePassword = useChangePassword()

  return <ChangePasswordScreen {...changePassword} />
}

export default ChangePasswordContainer
