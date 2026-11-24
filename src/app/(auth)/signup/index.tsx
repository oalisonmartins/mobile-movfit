import useSignup from "@/hooks/screens/use-signup"
import { SignupScreen } from "@/screens/signup"

const SignupContainer = () => {
  const signup = useSignup()

  return <SignupScreen {...signup} />
}

export default SignupContainer
