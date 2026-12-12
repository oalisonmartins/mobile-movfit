import { Control, UseFormSetFocus } from "react-hook-form"
import {
  ControlledInput,
  ControlledPasswordInput,
} from "@/presentation/components/shared/input"
import { SigninSchema } from "@/presentation/schemas/auth"

interface SigninFieldsProps {
  control: Control<SigninSchema>
  setFocus: UseFormSetFocus<SigninSchema>
}

export const SigninFields = ({ control, setFocus }: SigninFieldsProps) => {
  return (
    <>
      <ControlledInput
        control={control}
        name="email"
        label="E-mail"
        placeholder="voce@email.com"
        autoCapitalize="none"
        autoComplete="email"
        keyboardType="email-address"
        textContentType="emailAddress"
        enterKeyHint="next"
        onSubmitEditing={() => setFocus("password")}
      />

      <ControlledPasswordInput
        control={control}
        name="password"
        label="Senha"
        placeholder="Sua senha"
        autoComplete="current-password"
        textContentType="password"
        enterKeyHint="done"
        submitBehavior="blurAndSubmit"
      />
    </>
  )
}
