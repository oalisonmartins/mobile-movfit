import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { toast } from "sonner-native"
import { ApiError } from "@/api/errors"
import { ChangePasswordSchema, changePasswordSchema } from "@/schemas/auth"
import { authService } from "@/services/auth-service"
import { useSession } from "@/stores/session"

interface UseChangePasswordParams {
  onSuccess?: () => void
}

const useChangePassword = ({ onSuccess }: UseChangePasswordParams) => {
  const { setTokens } = useSession()

  const {
    control,
    reset,
    setError,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<ChangePasswordSchema>({
    resolver: zodResolver(changePasswordSchema),
    reValidateMode: "onChange",
    mode: "onSubmit",
    defaultValues: {
      currentPassword: "",
      newPassword: "",
    },
  })

  const onSubmit = async (data: ChangePasswordSchema) => {
    try {
      const tokens = await authService.changePassword(data)
      setTokens(tokens)

      toast.success("Senha alterada")
      reset()
      onSuccess?.()
    } catch (error) {
      if (
        error instanceof ApiError &&
        error.code === "INCORRECT_CURRENT_PASSWORD"
      ) {
        return setError("currentPassword", { message: error.message })
      }

      toast.error(
        error instanceof Error
          ? error.message
          : "Não foi possível alterar a senha. Tente novamente.",
      )
    }
  }

  return {
    control,
    isSubmitting,
    handleSubmit,
    onSubmit,
  }
}

export default useChangePassword
