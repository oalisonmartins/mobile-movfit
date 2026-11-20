import { Link } from "expo-router"
import { Control, UseFormHandleSubmit, UseFormSetFocus } from "react-hook-form"
import { Button } from "@/components/common/Button"
import { Text } from "@/components/common/Text"
import { Auth } from "@/components/screens/Auth"
import { spacing } from "@/constants/theme"
import { SigninSchema } from "@/schemas/auth"

interface SigninScreenProps {
  isSubmitting: boolean
  control: Control<SigninSchema>
  onSubmit: (data: SigninSchema) => Promise<void>
  handleSubmit: UseFormHandleSubmit<SigninSchema>
  setFocus: UseFormSetFocus<SigninSchema>
}

export const SigninScreen = ({
  isSubmitting,
  control,
  onSubmit,
  handleSubmit,
  setFocus,
}: SigninScreenProps) => {
  return (
    <Auth.Root>
      <Auth.Header
        title="Que bom te ver de novo"
        subtitle="Entre para continuar de onde parou."
      />

      <Auth.Panel>
        <Auth.Form>
          <Auth.SigninFields control={control} setFocus={setFocus} />

          <Link href="/(auth)/forgot-password" asChild>
            <Text
              variant="label"
              tone="brand"
              accessibilityRole="link"
              style={{ alignSelf: "flex-end", paddingVertical: spacing[1] }}
            >
              Esqueci a senha
            </Text>
          </Link>

          <Button
            label="Entrar"
            size="lg"
            fullWidth
            loading={isSubmitting}
            onPress={handleSubmit(onSubmit)}
          />
        </Auth.Form>

        <Auth.SwitchLink
          label="Ainda não tem conta?"
          action="Criar conta"
          href="/(auth)/signup"
        />
      </Auth.Panel>
    </Auth.Root>
  )
}
