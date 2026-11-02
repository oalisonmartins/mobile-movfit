import { zodResolver } from "@hookform/resolvers/zod"
import { router } from "expo-router"
import { Mail } from "lucide-react-native"
import { useState } from "react"
import { Controller, useForm } from "react-hook-form"
import { toast } from "sonner-native"
import { z } from "zod"
import { Auth } from "@/components/Auth"
import { Button } from "@/components/Button"
import { InfoNote } from "@/components/Feedback"
import { Input } from "@/components/Input"
import { Text } from "@/components/Text"
import { useForgotPassword } from "@/hooks/mutations/auth/use-forgot-password"

const schema = z.object({ email: z.email("Informe um e-mail válido") })
type Schema = z.infer<typeof schema>

const ForgotPasswordScreen = () => {
  const [sentEmail, setSentEmail] = useState<string | null>(null)
  const { mutateAsync: forgotPassword, isPending } = useForgotPassword()

  const { control, handleSubmit, getValues } = useForm<Schema>({
    resolver: zodResolver(schema),
    reValidateMode: "onSubmit",
    defaultValues: {
      email: "",
    },
  })

  const sendLink = async ({ email }: Schema) => {
    try {
      await forgotPassword({ email })
      setSentEmail(email)
      return true
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Algo deu errado. Tente novamente.")
      return false
    }
  }

  const resendLink = async () => {
    const isSent = await sendLink({ email: getValues("email") })

    if (isSent) {
      toast.success("Enviamos o link novamente")
    }
  }

  const goToSignin = () => {
    if (router.canGoBack()) {
      router.back()
      return
    }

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
            <Button label="Voltar para o login" onPress={goToSignin} size="lg" fullWidth />
            <Button
              label="Reenviar link"
              variant="ghost"
              onPress={resendLink}
              loading={isPending}
              size="lg"
              fullWidth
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
          <Controller
            control={control}
            name="email"
            render={({ field, fieldState }) => (
              <Input
                label="E-mail"
                icon={Mail}
                placeholder="voce@email.com"
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
                textContentType="emailAddress"
                enterKeyHint="send"
                ref={field.ref}
                aria-disabled={field.disabled}
                value={field.value}
                onChangeText={field.onChange}
                onBlur={field.onBlur}
                onSubmitEditing={() => handleSubmit(sendLink)()}
                error={fieldState.error?.message}
              />
            )}
          />

          <InfoNote tone="warning">A recuperação de senha ainda está em desenvolvimento.</InfoNote>

          <Button label="Enviar link" onPress={handleSubmit(sendLink)} loading={isPending} size="lg" fullWidth />
        </Auth.Form>

        <Auth.SwitchLink label="Lembrou a senha?" action="Entrar" href="/signin" />
      </Auth.Panel>
    </Auth.Root>
  )
}

export default ForgotPasswordScreen
