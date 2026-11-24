import useSignin from "@/hooks/screens/use-signin"
import { SigninScreen } from "@/screens/signin"

const SigninContainer = () => {
  const signin = useSignin()

  return <SigninScreen {...signin} />
}

export default SigninContainer
