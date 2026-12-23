import { useSignIn } from "@/presentation/hooks/screens/auth"
import { SignInScreen } from "@/presentation/screens/auth/sign-in"

export default function SignInContainer() {
  const {
    control,
    handleSignIn,
    handleSubmit,
    hasCredentialError,
    isSubmitting,
    setFocus,
    socialSignIn,
  } = useSignIn()

  return (
    <SignInScreen
      control={control}
      handleSignIn={handleSignIn}
      handleSubmit={handleSubmit}
      hasCredentialError={hasCredentialError}
      isSubmitting={isSubmitting}
      setFocus={setFocus}
      socialSignIn={socialSignIn}
    />
  )
}
