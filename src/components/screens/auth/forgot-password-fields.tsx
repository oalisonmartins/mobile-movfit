import { Control } from "react-hook-form"
import { ControlledInput } from "@/components/shared/input"
import { ForgotPasswordSchema } from "@/schemas/auth"

interface ForgotPasswordFieldsProps {
  control: Control<ForgotPasswordSchema>
}

export const ForgotPasswordFields = ({
  control,
}: ForgotPasswordFieldsProps) => {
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
