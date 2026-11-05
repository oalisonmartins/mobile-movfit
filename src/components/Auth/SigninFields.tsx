import { Mail } from "lucide-react-native"
import { Control, UseFormSetFocus } from "react-hook-form"
import { SigninSchema } from "@/schemas/auth"
import { ControlledInput } from "../Input/ControlledInput"
import { ControlledPasswordInput } from "../Input/ControlledPasswordInput"

type Props = {
  control: Control<SigninSchema>
  setFocus: UseFormSetFocus<SigninSchema>
}

export const SigninFields = ({ control, setFocus }: Props) => {
  return (
    <>
      <ControlledInput
        control={control}
        name="email"
        label="E-mail"
        icon={Mail}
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
