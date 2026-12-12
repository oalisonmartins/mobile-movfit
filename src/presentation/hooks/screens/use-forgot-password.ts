import { zodResolver } from "@hookform/resolvers/zod"
import { router } from "expo-router"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { ForgotPasswordService } from "@/infrastructure/http/services/auth/forgot-password-service"
import { toast } from "@/infrastructure/lib/toast"
import { FORGOT_PASSWORD_COPY } from "@/presentation/copies/screens/forgot-password"
import {
  ForgotPasswordSchema,
  forgotPasswordSchema,
} from "@/presentation/schemas/auth"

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

  const sendLink = async ({ email }: ForgotPasswordSchema) => {
    const forgotPasswordService = new ForgotPasswordService()

    try {
      await forgotPasswordService.execute({ email })

      setSentEmail(email)

      return true
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : FORGOT_PASSWORD_COPY.genericError,
      )

      return false
    }
  }

  const resendLink = handleSubmit(async data => {
    const isSent = await sendLink(data)

    if (isSent) {
      toast.success(FORGOT_PASSWORD_COPY.resendSuccess)
    }
  })

  const correctEmail = () => {
    setSentEmail(null)
  }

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
    correctEmail,
    backToSignin,
  }
}

export default useForgotPassword
