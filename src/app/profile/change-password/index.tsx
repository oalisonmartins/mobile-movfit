import { useChangePassword } from "@/presentation/hooks/screens/profile"
import { ChangePasswordScreen } from "@/presentation/screens/profile/change-password"

export default function ChangePasswordContainer() {
  const {
    control,
    hasPassword,
    isSendingReset,
    isSubmitting,
    newPassword,
    onBack,
    onForgot,
    onSubmit,
  } = useChangePassword()

  return (
    <ChangePasswordScreen
      control={control}
      hasPassword={hasPassword}
      isSendingReset={isSendingReset}
      isSubmitting={isSubmitting}
      newPassword={newPassword}
      onBack={onBack}
      onForgot={onForgot}
      onSubmit={onSubmit}
    />
  )
}
