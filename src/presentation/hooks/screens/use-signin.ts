import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { INVALID_CREDENTIALS_ERROR_CODE } from "@/constants/auth/error-codes"
import { ApiError } from "@/infrastructure/http/errors/api-error"
import { SignInService } from "@/infrastructure/http/services/auth/sign-in-service"
import { toast } from "@/infrastructure/lib/toast"
import { SIGNIN_COPY } from "@/presentation/copies/screens/signin"
import useSocialSignIn from "@/presentation/hooks/use-social-sign-in"
import { SigninSchema, signinSchema } from "@/presentation/schemas/auth"

const isCredentialError = (error: unknown) =>
  error instanceof ApiError && error.code === INVALID_CREDENTIALS_ERROR_CODE

const useSignin = () => {
  const socialSignIn = useSocialSignIn()
  const [hasCredentialError, setHasCredentialError] = useState(false)
  const {
    control,
    handleSubmit,
    setFocus,
    formState: { isSubmitting },
  } = useForm<SigninSchema>({
    resolver: zodResolver(signinSchema),
    reValidateMode: "onChange",
    mode: "onSubmit",
    defaultValues: {
      email: "",
      password: "",
    },
  })

  const onSubmit = async (data: SigninSchema) => {
    setHasCredentialError(false)

    const signInService = new SignInService()

    try {
      await signInService.execute(data)
    } catch (error) {
      if (isCredentialError(error)) {
        setHasCredentialError(true)
        return
      }

      toast.error(
        error instanceof Error ? error.message : SIGNIN_COPY.genericError,
      )
    }
  }

  return {
    socialSignIn,
    onSubmit,
    control,
    isSubmitting,
    handleSubmit,
    setFocus,
    hasCredentialError,
  }
}

export default useSignin
