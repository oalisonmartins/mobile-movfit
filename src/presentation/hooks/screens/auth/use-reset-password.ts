import { zodResolver } from "@hookform/resolvers/zod"
import { router, useLocalSearchParams } from "expo-router"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { INVALID_RESET_LINK_ERROR_CODES } from "@/application/constants/auth/error-codes"
import { authController } from "@/application/controllers/auth-controller"
import { RESET_PASSWORD_COPY } from "@/presentation/copies/screens/reset-password"
import {
  ResetPasswordSchema,
  resetPasswordSchema,
} from "@/presentation/schemas/auth"
import { ApiError } from "@/shared/errors/api-error"
import { toast } from "@/shared/lib/toast"

function isInvalidLinkError(error: unknown) {
  return (
    error instanceof ApiError &&
    INVALID_RESET_LINK_ERROR_CODES.includes(error.code)
  )
}

export function useResetPassword() {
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

  async function onSubmit({ newPassword }: ResetPasswordSchema) {
    if (!token) {
      return
    }

    try {
      await authController.resetPassword({ token, newPassword })

      router.replace("/(auth)/sign-in")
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

  function requestNewLink() {
    router.replace("/(auth)/forgot-password")
  }

  function backToSignin() {
    router.replace("/(auth)/sign-in")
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
