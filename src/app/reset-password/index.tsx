import useResetPassword from "@/hooks/useResetPassword"
import { ResetPasswordScreen } from "@/screens/reset-password"

const ResetPasswordContainer = () => {
  const {
    token,
    control,
    newPassword,
    isSubmitting,
    passwordRulesHeight,
    handleSubmit,
    onSubmit,
    setPasswordRulesHeight,
  } = useResetPassword()

  return (
    <ResetPasswordScreen
      token={token}
      control={control}
      newPassword={newPassword}
      isSubmitting={isSubmitting}
      passwordRulesHeight={passwordRulesHeight}
      handleSubmit={handleSubmit}
      onSubmit={onSubmit}
      setPasswordRulesHeight={setPasswordRulesHeight}
    />
  )
}

export default ResetPasswordContainer
