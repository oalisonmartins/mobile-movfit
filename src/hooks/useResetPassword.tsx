import { zodResolver } from "@hookform/resolvers/zod"
import { router, useLocalSearchParams } from "expo-router"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { toast } from "sonner-native"
import { ResetPasswordSchema, resetPasswordSchema } from "@/schemas/auth"
import { authService } from "@/services/auth-service"
import { useSession } from "@/stores/session"

const useResetPassword = () => {
  const { token } = useLocalSearchParams<{ token?: string }>()

  const [passwordRulesHeight, setPasswordRulesHeight] = useState(0)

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

  const onSubmit = async (data: ResetPasswordSchema) => {
    if (!token) return

    try {
      await authService.resetPassword({
        token,
        newPassword: data.newPassword,
      })

      if (useSession.getState().tokens) {
        await authService.signout()
      }

      router.replace("/(auth)/signin")
      toast.success("Senha redefinida. Entre com a nova senha.")
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Algo deu errado. Tente novamente.",
      )
    }
  }

  return {
    token,
    control,
    newPassword,
    isSubmitting,
    passwordRulesHeight,
    handleSubmit,
    onSubmit,
    setPasswordRulesHeight,
  }
}

export default useResetPassword
