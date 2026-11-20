import { zodResolver } from "@hookform/resolvers/zod"
import { router } from "expo-router"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { toast } from "sonner-native"
import { ForgotPasswordSchema, forgotPasswordSchema } from "@/schemas/auth"
import { authService } from "@/services/auth-service"

const useForgotPassword = () => {
  const [sentEmail, setSentEmail] = useState<string | null>(null)

  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<ForgotPasswordSchema>({
    resolver: zodResolver(forgotPasswordSchema),
    reValidateMode: "onChange",
    mode: "onSubmit",
    defaultValues: {
      email: "",
    },
  })

  const sendLink = async (data: ForgotPasswordSchema) => {
    try {
      await authService.forgotPassword({ email: data.email })

      setSentEmail(data.email)

      return true
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Algo deu errado. Tente novamente.",
      )
      return false
    }
  }

  const resendLink = handleSubmit(async data => {
    const isSent = await sendLink(data)

    if (isSent) {
      toast.success("Enviamos o link novamente")
    }
  })

  const backToSignin = () => {
    if (router.canGoBack()) {
      return router.back()
    }
    router.replace("/signin")
  }

  return {
    sentEmail,
    control,
    isSubmitting,
    handleSubmit,
    sendLink,
    resendLink,
    backToSignin,
  }
}

export default useForgotPassword
