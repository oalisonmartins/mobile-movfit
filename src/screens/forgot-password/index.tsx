import { Control, UseFormHandleSubmit } from "react-hook-form"
import { Button } from "@/components/common/Button"
import { Text } from "@/components/common/Text"
import { Auth } from "@/components/screens/Auth"
import { ForgotPasswordSchema } from "@/schemas/auth"

interface ForgotPasswordScreenProps {
  sentEmail: string | null
  control: Control<ForgotPasswordSchema>
  isSubmitting: boolean
  handleSubmit: UseFormHandleSubmit<ForgotPasswordSchema>
  sendLink: (data: ForgotPasswordSchema) => Promise<boolean>
  resendLink: () => Promise<void>
  backToSignin: () => void
}

export const ForgotPasswordScreen = ({
  sentEmail,
  control,
  isSubmitting,
  handleSubmit,
  sendLink,
  resendLink,
  backToSignin,
}: ForgotPasswordScreenProps) => {
  if (sentEmail) {
    return (
      <Auth.Root>
        <Auth.Header
          title="Confira seu e-mail"
          subtitle={`Se houver uma conta com ${sentEmail}, você vai receber um link para criar uma nova senha.`}
        />

        <Auth.Panel>
          <Auth.Form>
            <Button
              label="Voltar para o login"
              size="lg"
              fullWidth
              onPress={backToSignin}
            />

            <Button
              label="Reenviar link"
              variant="ghost"
              size="lg"
              fullWidth
              onPress={resendLink}
              loading={isSubmitting}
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

          <Button
            label="Enviar link"
            size="lg"
            fullWidth
            loading={isSubmitting}
            onPress={handleSubmit(sendLink)}
          />
        </Auth.Form>

        <Auth.SwitchLink
          label="Lembrou a senha?"
          action="Entrar"
          href="/(auth)/signin"
        />
      </Auth.Panel>
    </Auth.Root>
  )
}
