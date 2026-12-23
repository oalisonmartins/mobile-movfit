import { useSignUp } from "@/presentation/hooks/screens/auth"
import { SignUpScreen } from "@/presentation/screens/auth/sign-up"

export default function SignUpContainer() {
  const {
    control,
    socialSignIn,
    passwordRulesHeight,
    hasPendingPasswordRule,
    password,
    isSubmitting,
    handleSignUp,
    setFocus,
    handleSubmit,
    setPasswordRulesHeight,
  } = useSignUp()

  return (
    <SignUpScreen
      control={control}
      socialSignIn={socialSignIn}
      hasPendingPasswordRule={hasPendingPasswordRule}
      passwordRulesHeight={passwordRulesHeight}
      isSubmitting={isSubmitting}
      password={password}
      handleSubmit={handleSubmit}
      handleSignUp={handleSignUp}
      setFocus={setFocus}
      setPasswordRulesHeight={setPasswordRulesHeight}
    />
  )
}
