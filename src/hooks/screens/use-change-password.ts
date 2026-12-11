import { zodResolver } from "@hookform/resolvers/zod"
import { useQueryClient } from "@tanstack/react-query"
import { router } from "expo-router"
import { useState } from "react"
import { useForm, useWatch } from "react-hook-form"
import { ApiError } from "@/api/errors"
import { CHANGE_PASSWORD_COPY } from "@/copies/screens/change-password"
import { useMe } from "@/hooks/data/user/use-me"
import { keys } from "@/lib/query/keys"
import { toast } from "@/lib/toast"
import { type ChangePasswordSchema, changePasswordSchema } from "@/schemas/auth"
import { authService } from "@/services/auth-service"
import { useSession } from "@/stores/session"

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
    newPassword: password,
  }: ChangePasswordSchema) => {
    try {
      const tokens = await authService.changePassword({
        currentPassword: hasPassword ? currentPassword : undefined,
        newPassword: password,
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
        setError("currentPassword", { message: error.message })
        return
      }

      toast.error(
        error instanceof Error ? error.message : CHANGE_PASSWORD_COPY.saveError,
      )
    }
  }

  const requestReset = async () => {
    setIsSendingReset(true)

    try {
      await authService.forgotPassword({ email: me.email })
      toast.success(CHANGE_PASSWORD_COPY.resetSent)
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : CHANGE_PASSWORD_COPY.saveError,
      )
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
