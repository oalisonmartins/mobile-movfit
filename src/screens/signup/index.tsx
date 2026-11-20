import { Dispatch, SetStateAction } from "react"
import { Control, UseFormHandleSubmit, UseFormSetFocus } from "react-hook-form"
import { Button } from "@/components/common/Button"
import { Auth } from "@/components/screens/Auth"
import { sizes, spacing } from "@/constants/theme"
import { SignupSchema } from "@/schemas/auth"

interface SignupScreenProps {
  control: Control<SignupSchema>
  password: string
  passwordRulesHeight: number
  isSubmitting: boolean
  setFocus: UseFormSetFocus<SignupSchema>
  onSubmit: (data: SignupSchema) => Promise<void>
  handleSubmit: UseFormHandleSubmit<SignupSchema>
  setPasswordRulesHeight: Dispatch<SetStateAction<number>>
}

export const SignupScreen = ({
  control,
  password,
  passwordRulesHeight,
  isSubmitting,
  handleSubmit,
  onSubmit,
  setFocus,
  setPasswordRulesHeight,
}: SignupScreenProps) => {
  return (
    <Auth.Root
      keyboardBottomOffset={
        sizes.input.height / 2 + spacing[4] + passwordRulesHeight + spacing[4]
      }
    >
      <Auth.Header
        title="Crie sua conta"
        subtitle="Leva menos de um minuto. Depois, três passos rápidos para calcular suas metas."
      />

      <Auth.Panel>
        <Auth.Form>
          <Auth.SignupFields control={control} setFocus={setFocus} />

          <Auth.PasswordRules
            password={password}
            onLayout={({ nativeEvent }) =>
              setPasswordRulesHeight(nativeEvent.layout.height)
            }
          />

          <Button
            label="Criar conta"
            size="lg"
            fullWidth
            loading={isSubmitting}
            onPress={handleSubmit(onSubmit)}
          />
        </Auth.Form>

        <Auth.SwitchLink
          label="Já tem conta?"
          action="Entrar"
          href="/(auth)/signin"
        />
      </Auth.Panel>
    </Auth.Root>
  )
}
