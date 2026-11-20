import useSignup from "@/hooks/useSignup"
import { SignupScreen } from "@/screens/signup"

const SignupContainer = () => {
  const {
    control,
    password,
    passwordRulesHeight,
    isSubmitting,
    handleSubmit,
    onSubmit,
    setFocus,
    setPasswordRulesHeight,
  } = useSignup()

  return (
    <SignupScreen
      control={control}
      password={password}
      passwordRulesHeight={passwordRulesHeight}
      isSubmitting={isSubmitting}
      handleSubmit={handleSubmit}
      onSubmit={onSubmit}
      setFocus={setFocus}
      setPasswordRulesHeight={setPasswordRulesHeight}
    />
  )
}

export default SignupContainer
