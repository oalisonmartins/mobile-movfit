import useSignin from "@/hooks/useSignin"
import { SigninScreen } from "@/screens/signin"

const SigninContainer = () => {
  const { control, isSubmitting, handleSubmit, onSubmit, setFocus } =
    useSignin()

  return (
    <SigninScreen
      isSubmitting={isSubmitting}
      control={control}
      onSubmit={onSubmit}
      setFocus={setFocus}
      handleSubmit={handleSubmit}
    />
  )
}

export default SigninContainer
