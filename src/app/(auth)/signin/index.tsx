import useSignin from "@/presentation/hooks/screens/use-signin"
import { SigninScreen } from "@/presentation/screens/signin"

const SigninContainer = () => {
  const signin = useSignin()

  return <SigninScreen {...signin} />
}

export default SigninContainer
