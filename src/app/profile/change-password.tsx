import useChangePassword from "@/hooks/screens/use-change-password"
import { ChangePasswordScreen } from "@/screens/change-password"

const ChangePasswordContainer = () => {
  const changePassword = useChangePassword()

  return <ChangePasswordScreen {...changePassword} />
}

export default ChangePasswordContainer
