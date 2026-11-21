import useSignup from "@/hooks/useSignup"
import { SignupScreen } from "@/screens/signup"

const SignupContainer = () => {
  const signup = useSignup()

  return <SignupScreen {...signup} />
}

export default SignupContainer
