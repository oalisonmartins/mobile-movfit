import { Mail } from "lucide-react-native"
import { Control, UseFormSetFocus } from "react-hook-form"
import {
  ControlledInput,
  ControlledPasswordInput,
} from "@/components/common/Input"
import { SigninSchema } from "@/schemas/auth"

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
