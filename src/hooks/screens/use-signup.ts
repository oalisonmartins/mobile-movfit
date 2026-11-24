import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { SIGNUP_COPY } from "@/copies/screens/signup"
import useSocialSignIn from "@/hooks/use-social-sign-in"
import { toast } from "@/lib/toast"
import { SignupSchema, signupSchema } from "@/schemas/auth"
import { authService } from "@/services/auth-service"

const useSignup = () => {
  const socialSignIn = useSocialSignIn()
  const [passwordRulesHeight, setPasswordRulesHeight] = useState(0)

  const {
    control,
    watch,
    handleSubmit,
    setFocus,
    formState: { isSubmitting },
  } = useForm<SignupSchema>({
    resolver: zodResolver(signupSchema),
    reValidateMode: "onChange",
    mode: "onSubmit",
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  })

  const password = watch("password")

  const onSubmit = async (data: SignupSchema) => {
    try {
      await authService.signup(data)
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : SIGNUP_COPY.genericError,
      )
    }
  }

  return {
    socialSignIn,
    control,
    password,
    passwordRulesHeight,
    isSubmitting,
    onSubmit,
    handleSubmit,
    setFocus,
    setPasswordRulesHeight,
  }
}

export default useSignup
