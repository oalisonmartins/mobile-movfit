import { zodResolver } from "@hookform/resolvers/zod"
import { router, useLocalSearchParams } from "expo-router"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { INVALID_RESET_LINK_ERROR_CODES } from "@/constants/auth/error-codes"
import { ApiError } from "@/infrastructure/http/errors/api-error"
import { ResetPasswordService } from "@/infrastructure/http/services/auth/reset-password-service"
import { SignOutService } from "@/infrastructure/http/services/auth/sign-out-service"
import { toast } from "@/infrastructure/lib/toast"
import { RESET_PASSWORD_COPY } from "@/presentation/copies/screens/reset-password"
import {
  ResetPasswordSchema,
  resetPasswordSchema,
} from "@/presentation/schemas/auth"
import { useSession } from "@/presentation/stores/session"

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

  const onSubmit = async ({ newPassword }: ResetPasswordSchema) => {
    if (!token) {
      return
    }

    const resetPasswordService = new ResetPasswordService()

    try {
      await resetPasswordService.execute({ token, newPassword })

      const tokens = useSession.getState().state.tokens

      if (tokens) {
        const signOutService = new SignOutService()
        await signOutService.execute()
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
