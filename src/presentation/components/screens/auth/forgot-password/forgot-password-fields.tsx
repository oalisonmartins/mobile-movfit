import { Control } from "react-hook-form"
import { ForgotPasswordSchema } from "@/presentation/schemas/auth"
import { ControlledInput } from "@/shared/components/input"

interface ForgotPasswordFieldsProps {
  control: Control<ForgotPasswordSchema>
}

export function ForgotPasswordFields({ control }: ForgotPasswordFieldsProps) {
  return (
    <ControlledInput
      control={control}
      name="email"
      label="E-mail"
      placeholder="voce@email.com"
      keyboardType="email-address"
      autoCapitalize="none"
      autoComplete="email"
      textContentType="emailAddress"
      enterKeyHint="done"
      submitBehavior="blurAndSubmit"
    />
  )
}
