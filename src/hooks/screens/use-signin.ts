import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { ApiError } from "@/api/errors"
import { INVALID_CREDENTIALS_ERROR_CODE } from "@/constants/auth/error-codes"
import { SIGNIN_COPY } from "@/copies/screens/signin"
import useSocialSignIn from "@/hooks/use-social-sign-in"
import { toast } from "@/lib/toast"
import { SigninSchema, signinSchema } from "@/schemas/auth"
import { authService } from "@/services/auth-service"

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

    try {
      await authService.signin(data)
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
