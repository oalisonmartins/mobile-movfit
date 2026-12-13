import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { PASSWORD_RULES } from "@/constants/password-rules"
import { SignUpService } from "@/infrastructure/http/services/auth/sign-up-service"
import { toast } from "@/infrastructure/lib/toast"
import { SIGNUP_COPY } from "@/presentation/copies/screens/signup"
import useSocialSignIn from "@/presentation/hooks/use-social-sign-in"
import { SignupSchema, signupSchema } from "@/presentation/schemas/auth"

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
  const hasPendingPasswordRule = PASSWORD_RULES.some(
    rule => !rule.test(password),
  )

  const onSubmit = async (data: SignupSchema) => {
    const signUpService = new SignUpService()

    try {
      await signUpService.execute(data)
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
    hasPendingPasswordRule,
    isSubmitting,
    onSubmit,
    handleSubmit,
    setFocus,
    setPasswordRulesHeight,
  }
}

export default useSignup
