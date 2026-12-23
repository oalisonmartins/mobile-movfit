import { zodResolver } from "@hookform/resolvers/zod"
import { router } from "expo-router"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { authController } from "@/application/controllers/auth-controller"
import { FORGOT_PASSWORD_COPY } from "@/presentation/copies/screens/forgot-password"
import {
  ForgotPasswordSchema,
  forgotPasswordSchema,
} from "@/presentation/schemas/auth"
import { toast } from "@/shared/lib/toast"

export function useForgotPassword() {
  const [sentEmail, setSentEmail] = useState<string | null>(null)

  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<ForgotPasswordSchema>({
    resolver: zodResolver(forgotPasswordSchema),
    reValidateMode: "onChange",
    mode: "onSubmit",
    defaultValues: { email: "" },
  })

  async function sendLink({ email }: ForgotPasswordSchema) {
    try {
      await authController.forgotPassword({ email })

      setSentEmail(email)
      return true
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message)
        return false
      }

      toast.error(FORGOT_PASSWORD_COPY.genericError)
      return false
    }
  }

  const resendLink = handleSubmit(async data => {
    const isSent = await sendLink(data)

    if (isSent) {
      toast.success(FORGOT_PASSWORD_COPY.resendSuccess)
    }
  })

  function correctEmail() {
    setSentEmail(null)
  }

  function backToSignIn() {
    if (router.canGoBack()) {
      void router.back()
    }
    router.replace("/(auth)/sign-in")
  }

  return {
    sentEmail,
    control,
    isSubmitting,
    handleSubmit,
    sendLink,
    resendLink,
    correctEmail,
    backToSignIn,
  }
}
