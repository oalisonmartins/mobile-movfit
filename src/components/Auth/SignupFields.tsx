import { Mail, User } from "lucide-react-native"
import { Control, UseFormSetFocus } from "react-hook-form"
import { SignupSchema } from "@/schemas/auth"
import { ControlledInput } from "../Input/ControlledInput"
import { ControlledPasswordInput } from "../Input/ControlledPasswordInput"

type Props = {
  control: Control<SignupSchema>
  setFocus: UseFormSetFocus<SignupSchema>
}

export const SignupFields = ({ control, setFocus }: Props) => {
  return (
    <>
      <ControlledInput
        control={control}
        name="name"
        label="Nome"
        icon={User}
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
        icon={Mail}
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
