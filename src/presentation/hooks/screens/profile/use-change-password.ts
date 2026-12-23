import { zodResolver } from "@hookform/resolvers/zod"
import { router } from "expo-router"
import { useState } from "react"
import { useForm, useWatch } from "react-hook-form"
import { authController } from "@/application/controllers/auth-controller"
import { useGetMe } from "@/application/hooks/data/user/use-get-me"
import { CHANGE_PASSWORD_COPY } from "@/presentation/copies/screens/change-password"
import {
  type ChangePasswordSchema,
  changePasswordSchema,
} from "@/presentation/schemas/auth"
import { ApiError } from "@/shared/errors/api-error"
import { toast } from "@/shared/lib/toast"

export type UseChangePasswordReturn = ReturnType<typeof useChangePassword>

export function useChangePassword() {
  const [isSendingReset, setIsSendingReset] = useState(false)

  const { data: me } = useGetMe()
  const hasPassword = me.hasPassword !== false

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

  async function submit({
    currentPassword,
    newPassword,
  }: ChangePasswordSchema) {
    try {
      await authController.changePassword({
        currentPassword: hasPassword ? currentPassword : undefined,
        newPassword,
      })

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

  async function requestReset() {
    setIsSendingReset(true)

    try {
      await authController.forgotPassword({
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
