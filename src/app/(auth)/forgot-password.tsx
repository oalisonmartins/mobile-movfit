import { zodResolver } from "@hookform/resolvers/zod"
import { router } from "expo-router"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { toast } from "sonner-native"
import { Button } from "@/components/common/Button"
import { InfoNote } from "@/components/common/Feedback"
import { Text } from "@/components/common/Text"
import { Auth } from "@/components/screens/Auth"
import { useForgotPassword } from "@/hooks/mutations/auth/use-forgot-password"
import { ForgotPasswordSchema, forgotPasswordSchema } from "@/schemas/auth"

const ForgotPasswordScreen = () => {
  const [sentEmail, setSentEmail] = useState<string | null>(null)

  const { mutateAsync: forgotPassword, isPending } = useForgotPassword()

  const { control, handleSubmit, getValues } = useForm<ForgotPasswordSchema>({
    resolver: zodResolver(forgotPasswordSchema),
    reValidateMode: "onChange",
    mode: "onSubmit",
    defaultValues: {
      email: "",
    },
  })

  const sendLink = async (data: ForgotPasswordSchema) => {
    try {
      await forgotPassword({
        email: data.email,
      })

      setSentEmail(data.email)

      return true
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Algo deu errado. Tente novamente.")
      return false
    }
  }

  const resendLink = async () => {
    const isSent = await sendLink({
      email: getValues("email"),
    })

    if (isSent) toast.success("Enviamos o link novamente")
  }

  const backToSignin = () => {
    if (router.canGoBack()) return router.back()

    router.replace("/signin")
  }

  if (sentEmail) {
    return (
      <Auth.Root>
        <Auth.Header
          title="Confira seu e-mail"
          subtitle={`Se houver uma conta com ${sentEmail}, você vai receber um link para criar uma nova senha.`}
        />

        <Auth.Panel>
          <Auth.Form>
            <Button label="Voltar para o login" size="lg" fullWidth onPress={backToSignin} />

            <Button
              label="Reenviar link"
              variant="ghost"
              size="lg"
              fullWidth
              onPress={resendLink}
              loading={isPending}
            />
          </Auth.Form>

          <Text variant="caption" tone="muted" style={{ textAlign: "center" }}>
            Não chegou? Olhe também a caixa de spam.
          </Text>
        </Auth.Panel>
      </Auth.Root>
    )
  }

  return (
    <Auth.Root>
      <Auth.Header
        title="Esqueceu a senha?"
        subtitle="Informe o e-mail da sua conta e enviaremos um link para criar uma nova senha."
      />

      <Auth.Panel>
        <Auth.Form>
          <Auth.ForgotPasswordFields control={control} />

          <InfoNote tone="warning">A recuperação de senha ainda está em desenvolvimento.</InfoNote>

          <Button label="Enviar link" size="lg" fullWidth loading={isPending} onPress={handleSubmit(sendLink)} />
        </Auth.Form>

        <Auth.SwitchLink label="Lembrou a senha?" action="Entrar" href="/(auth)/signin" />
      </Auth.Panel>
    </Auth.Root>
  )
}

export default ForgotPasswordScreen
