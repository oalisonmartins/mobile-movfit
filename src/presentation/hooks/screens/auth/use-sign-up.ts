import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { authController } from "@/application/controllers/auth-controller"
import { PASSWORD_RULES } from "@/presentation/constants/password-rules"
import { SIGNUP_COPY } from "@/presentation/copies/screens/signup"
import { useSocialSignIn } from "@/presentation/hooks/auth/use-social-sign-in"
import { SignUpSchema, signUpSchema } from "@/presentation/schemas/auth"
import { toast } from "@/shared/lib/toast"

export function useSignUp() {
  const socialSignIn = useSocialSignIn()

  const [passwordRulesHeight, setPasswordRulesHeight] = useState(0)

  const {
    control,
    watch,
    handleSubmit,
    setFocus,
    formState: { isSubmitting },
  } = useForm<SignUpSchema>({
    resolver: zodResolver(signUpSchema),
    reValidateMode: "onChange",
    mode: "onSubmit",
    defaultValues: { name: "", email: "", password: "" },
  })

  const password = watch("password")
  const hasPendingPasswordRule = PASSWORD_RULES.some(rule => {
    return !rule.test(password)
  })

  async function handleSignUp({ name, email, password }: SignUpSchema) {
    try {
      await authController.signUp({ name, email, password })
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message)
        return
      }

      toast.error(SIGNUP_COPY.genericError)
    }
  }

  return {
    socialSignIn,
    control,
    password,
    passwordRulesHeight,
    hasPendingPasswordRule,
    isSubmitting,
    handleSignUp,
    handleSubmit,
    setFocus,
    setPasswordRulesHeight,
  }
}
