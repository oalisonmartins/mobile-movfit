import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { authController } from "@/application/controllers/auth-controller"
import { SIGNIN_COPY } from "@/presentation/copies/screens/signin"
import { useSocialSignIn } from "@/presentation/hooks/auth/use-social-sign-in"
import { SignInSchema, signInSchema } from "@/presentation/schemas/auth"
import { toast } from "@/shared/lib/toast"
import { isCredentialError } from "../../../helpers/is-credential-error"

export function useSignIn() {
  const socialSignIn = useSocialSignIn()

  const [hasCredentialError, setHasCredentialError] = useState(false)

  const {
    control,
    handleSubmit,
    setFocus,
    formState: { isSubmitting },
  } = useForm<SignInSchema>({
    resolver: zodResolver(signInSchema),
    reValidateMode: "onChange",
    mode: "onSubmit",
    defaultValues: { email: "", password: "" },
  })

  async function handleSignIn({ email, password }: SignInSchema) {
    setHasCredentialError(false)

    try {
      await authController.signIn({ email, password })
    } catch (error) {
      if (isCredentialError(error)) {
        setHasCredentialError(true)
        return
      }

      if (error instanceof Error) {
        toast.error(error.message)
        return
      }

      toast.error(SIGNIN_COPY.genericError)
    }
  }

  return {
    socialSignIn,
    handleSignIn,
    control,
    isSubmitting,
    handleSubmit,
    setFocus,
    hasCredentialError,
  }
}
