import useSignup from "@/presentation/hooks/screens/use-signup"
import { SignupScreen } from "@/presentation/screens/signup"

const SignupContainer = () => {
  const signup = useSignup()

  return <SignupScreen {...signup} />
}

export default SignupContainer
