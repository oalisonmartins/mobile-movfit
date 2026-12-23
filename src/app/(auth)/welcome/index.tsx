import { useWelcome } from "@/presentation/hooks/screens/auth"
import { WelcomeScreen } from "@/presentation/screens/auth/welcome"

export default function WelcomeContainer() {
  const { openSignInPage, openSignUpPage } = useWelcome()

  return (
    <WelcomeScreen
      onCreateAccountPress={openSignUpPage}
      onSignInPress={openSignInPage}
    />
  )
}
