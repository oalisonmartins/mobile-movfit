import { Control, UseFormSetFocus } from "react-hook-form"
import {
  ControlledInput,
  ControlledPasswordInput,
} from "@/presentation/components/shared/input"
import { SignupSchema } from "@/presentation/schemas/auth"

interface SignupFieldsProps {
  control: Control<SignupSchema>
  setFocus: UseFormSetFocus<SignupSchema>
}

export const SignupFields = ({ control, setFocus }: SignupFieldsProps) => {
  return (
    <>
      <ControlledInput
        control={control}
        name="name"
        label="Nome"
        placeholder="Como podemos te chamar"
        autoComplete="name"
        textContentType="name"
        autoCapitalize="words"
        enterKeyHint="next"
        onSubmitEditing={() => setFocus("email")}
      />

      <ControlledInput
        control={control}
        name="email"
        label="E-mail"
        placeholder="voce@email.com"
        autoComplete="email"
        textContentType="emailAddress"
        autoCapitalize="none"
        keyboardType="email-address"
        enterKeyHint="next"
        onSubmitEditing={() => setFocus("password")}
      />

      <ControlledPasswordInput
        control={control}
        name="password"
        label="Senha"
        placeholder="Crie uma senha"
        autoComplete="new-password"
        textContentType="newPassword"
        enterKeyHint="done"
        submitBehavior="blurAndSubmit"
      />
    </>
  )
}
