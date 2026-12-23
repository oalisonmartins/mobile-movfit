import { Control, UseFormSetFocus } from "react-hook-form"
import { SignInSchema } from "@/presentation/schemas/auth"
import {
  ControlledInput,
  ControlledPasswordInput,
} from "@/shared/components/input"

interface SignInFieldsProps {
  control: Control<SignInSchema>
  setFocus: UseFormSetFocus<SignInSchema>
}

export function SignInFields({ control, setFocus }: SignInFieldsProps) {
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
        onSubmitEditing={() => {
          setFocus("password")
        }}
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
