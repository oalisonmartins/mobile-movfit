import { zodResolver } from "@hookform/resolvers/zod"
import { router, useLocalSearchParams } from "expo-router"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { useUnistyles } from "react-native-unistyles"
import { toast } from "sonner-native"
import { Button } from "@/components/common/Button"
import { ControlledPasswordInput } from "@/components/common/Input"
import { Auth } from "@/components/screens/Auth"
import { useAuth } from "@/contexts/auth"
import { useResetPassword } from "@/hooks/mutations/auth/use-reset-password"
import { ResetPasswordSchema, resetPasswordSchema } from "@/schemas/auth"
import { useSession } from "@/stores/session"

const ResetPasswordScreen = () => {
  const {
    theme: { spacing, sizes },
  } = useUnistyles()
  const { token } = useLocalSearchParams<{ token?: string }>()
  const [passwordRulesHeight, setPasswordRulesHeight] = useState(0)

  const { mutateAsync: resetPassword, isPending } = useResetPassword()
  const { signout } = useAuth()

  const { control, watch, handleSubmit } = useForm<ResetPasswordSchema>({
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
      await resetPassword({
        token,
        newPassword: data.newPassword,
      })

      // A redefinição revoga todos os tokens emitidos antes dela, inclusive os de uma sessão aberta neste aparelho.
      if (useSession.getState().tokens) await signout()

      toast.success("Senha redefinida. Entre com a nova senha.")
      router.replace("/signin")
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Algo deu errado. Tente novamente.")
    }
  }

  if (!token) {
    return (
      <Auth.Root>
        <Auth.Header
          title="Link inválido"
          subtitle="Este link de redefinição de senha é inválido ou incompleto. Solicite um novo link."
        />

        <Auth.Panel>
          <Auth.Form>
            <Button
              label="Solicitar novo link"
              size="lg"
              fullWidth
              onPress={() => router.replace("/forgot-password")}
            />
          </Auth.Form>
        </Auth.Panel>
      </Auth.Root>
    )
  }

  return (
    <Auth.Root keyboardBottomOffset={sizes.input.height / 2 + spacing[4] + passwordRulesHeight + spacing[4]}>
      <Auth.Header title="Crie uma nova senha" subtitle="Depois de salvar, entre novamente com a nova senha." />

      <Auth.Panel>
        <Auth.Form>
          <ControlledPasswordInput
            control={control}
            name="newPassword"
            label="Nova senha"
            placeholder="Crie uma senha"
            autoComplete="new-password"
            textContentType="newPassword"
            enterKeyHint="done"
            submitBehavior="blurAndSubmit"
          />

          <Auth.PasswordRules
            password={newPassword}
            onLayout={({ nativeEvent }) => setPasswordRulesHeight(nativeEvent.layout.height)}
          />

          <Button label="Salvar nova senha" size="lg" fullWidth loading={isPending} onPress={handleSubmit(onSubmit)} />
        </Auth.Form>

        <Auth.SwitchLink label="Lembrou a senha?" action="Entrar" href="/(auth)/signin" />
      </Auth.Panel>
    </Auth.Root>
  )
}

export default ResetPasswordScreen
