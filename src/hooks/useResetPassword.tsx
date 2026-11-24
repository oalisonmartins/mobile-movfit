import { zodResolver } from "@hookform/resolvers/zod"
import { router, useLocalSearchParams } from "expo-router"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { ApiError } from "@/api/errors"
import { INVALID_RESET_LINK_ERROR_CODES } from "@/constants/auth/error-codes"
import { RESET_PASSWORD_COPY } from "@/copies/screens/reset-password"
import { toast } from "@/lib/toast"
import { ResetPasswordSchema, resetPasswordSchema } from "@/schemas/auth"
import { authService } from "@/services/auth-service"
import { useSession } from "@/stores/session"

const isInvalidLinkError = (error: unknown) =>
  error instanceof ApiError &&
  INVALID_RESET_LINK_ERROR_CODES.includes(error.code)

const useResetPassword = () => {
  const { token } = useLocalSearchParams<{ token?: string }>()

  const [passwordRulesHeight, setPasswordRulesHeight] = useState(0)
  const [hasRejectedLink, setHasRejectedLink] = useState(false)

  const {
    control,
    watch,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<ResetPasswordSchema>({
    resolver: zodResolver(resetPasswordSchema),
    reValidateMode: "onChange",
    mode: "onSubmit",
    defaultValues: {
      newPassword: "",
    },
  })

  const newPassword = watch("newPassword")
  const isLinkInvalid = !token || hasRejectedLink

  const onSubmit = async (data: ResetPasswordSchema) => {
    if (!token) return

    try {
      await authService.resetPassword({
        token,
        newPassword: data.newPassword,
      })

      if (useSession.getState().state.tokens) {
        await authService.signout()
      }

      router.replace("/(auth)/signin")
      toast.success(RESET_PASSWORD_COPY.success)
    } catch (error) {
      if (isInvalidLinkError(error)) {
        setHasRejectedLink(true)
        return
      }

      toast.error(
        error instanceof Error
          ? error.message
          : RESET_PASSWORD_COPY.genericError,
      )
    }
  }

  const requestNewLink = () => {
    router.replace("/(auth)/forgot-password")
  }

  const backToSignin = () => {
    router.replace("/(auth)/signin")
  }

  return {
    isLinkInvalid,
    control,
    newPassword,
    isSubmitting,
    passwordRulesHeight,
    handleSubmit,
    onSubmit,
    setPasswordRulesHeight,
    requestNewLink,
    backToSignin,
  }
}

export default useResetPassword
