import useSignin from "@/hooks/useSignin"
import { SigninScreen } from "@/screens/signin"

const SigninContainer = () => {
  const signin = useSignin()

  return <SigninScreen {...signin} />
}

export default SigninContainer
