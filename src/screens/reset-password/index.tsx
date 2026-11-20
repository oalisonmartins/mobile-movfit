import { router } from "expo-router"
import { Dispatch, SetStateAction } from "react"
import { Control, UseFormHandleSubmit } from "react-hook-form"
import { Button } from "@/components/common/Button"
import { ControlledPasswordInput } from "@/components/common/Input"
import { Auth } from "@/components/screens/Auth"
import { sizes, spacing } from "@/constants/theme"
import { ResetPasswordSchema } from "@/schemas/auth"

interface ResetPasswordScreenProps {
  token?: string
  control: Control<ResetPasswordSchema>
  newPassword: string
  passwordRulesHeight: number
  isSubmitting: boolean
  handleSubmit: UseFormHandleSubmit<ResetPasswordSchema>
  onSubmit: (data: ResetPasswordSchema) => Promise<void>
  setPasswordRulesHeight: Dispatch<SetStateAction<number>>
}

export const ResetPasswordScreen = ({
  token,
  control,
  newPassword,
  isSubmitting,
  passwordRulesHeight,
  handleSubmit,
  onSubmit,
  setPasswordRulesHeight,
}: ResetPasswordScreenProps) => {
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
    <Auth.Root
      keyboardBottomOffset={
        sizes.input.height / 2 + spacing[4] + passwordRulesHeight + spacing[4]
      }
    >
      <Auth.Header
        title="Crie uma nova senha"
        subtitle="Depois de salvar, entre novamente com a nova senha."
      />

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
            onLayout={({ nativeEvent }) =>
              setPasswordRulesHeight(nativeEvent.layout.height)
            }
          />

          <Button
            label="Salvar nova senha"
            size="lg"
            fullWidth
            loading={isSubmitting}
            onPress={handleSubmit(onSubmit)}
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
