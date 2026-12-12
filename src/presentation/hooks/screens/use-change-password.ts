import { zodResolver } from "@hookform/resolvers/zod"
import { useQueryClient } from "@tanstack/react-query"
import { router } from "expo-router"
import { useState } from "react"
import { useForm, useWatch } from "react-hook-form"
import { ApiError } from "@/infrastructure/http/errors/api-error"
import { ChangePasswordService } from "@/infrastructure/http/services/auth/change-password-service"
import { ForgotPasswordService } from "@/infrastructure/http/services/auth/forgot-password-service"
import { keys } from "@/infrastructure/lib/query/keys"
import { toast } from "@/infrastructure/lib/toast"
import { CHANGE_PASSWORD_COPY } from "@/presentation/copies/screens/change-password"
import { useMe } from "@/presentation/hooks/data/user/use-me"
import {
  type ChangePasswordSchema,
  changePasswordSchema,
} from "@/presentation/schemas/auth"
import { useSession } from "@/presentation/stores/session"

const useChangePassword = () => {
  const setTokens = useSession(({ actions }) => actions.setTokens)
  const { data: me } = useMe()
  const queryClient = useQueryClient()
  const hasPassword = me.hasPassword !== false
  const [isSendingReset, setIsSendingReset] = useState(false)

  const {
    control,
    setError,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<ChangePasswordSchema>({
    resolver: zodResolver(changePasswordSchema(hasPassword)),
    reValidateMode: "onChange",
    mode: "onSubmit",
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  })

  const newPassword = useWatch({ control, name: "newPassword" })

  const submit = async ({
    currentPassword,
    newPassword,
  }: ChangePasswordSchema) => {
    const changePasswordService = new ChangePasswordService()

    try {
      const tokens = await changePasswordService.execute({
        currentPassword: hasPassword ? currentPassword : undefined,
        newPassword,
      })

      setTokens(tokens)
      queryClient.invalidateQueries({ queryKey: keys.users.me() })

      toast.success(CHANGE_PASSWORD_COPY.saved)
      router.back()
    } catch (error) {
      if (
        error instanceof ApiError &&
        error.code === "INCORRECT_CURRENT_PASSWORD"
      ) {
        return setError("currentPassword", {
          message: error.message,
        })
      }

      if (error instanceof Error) {
        return toast.error(error.message)
      }

      toast.error(CHANGE_PASSWORD_COPY.saveError)
    }
  }

  const requestReset = async () => {
    setIsSendingReset(true)
    const forgotPasswordService = new ForgotPasswordService()

    try {
      await forgotPasswordService.execute({
        email: me.email,
      })

      toast.success(CHANGE_PASSWORD_COPY.resetSent)
    } catch (err) {
      if (err instanceof Error) {
        return toast.error(err.message)
      }

      toast.error(CHANGE_PASSWORD_COPY.saveError)
    } finally {
      setIsSendingReset(false)
    }
  }

  return {
    onBack: router.back,
    control,
    newPassword,
    hasPassword,
    isSubmitting,
    onSubmit: handleSubmit(submit),
    isSendingReset,
    onForgot: requestReset,
  }
}

export type ChangePasswordState = ReturnType<typeof useChangePassword>

export default useChangePassword
