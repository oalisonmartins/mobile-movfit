import { Control } from "react-hook-form"
import { ControlledInput } from "@/components/common/Input"
import { ForgotPasswordSchema } from "@/schemas/auth"

type Props = {
  control: Control<ForgotPasswordSchema>
}

export const ForgotPasswordFields = ({ control }: Props) => {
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
