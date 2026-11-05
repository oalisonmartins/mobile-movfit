import { Mail } from "lucide-react-native"
import { Control, Controller, UseFormSetFocus } from "react-hook-form"
import { SigninSchema } from "@/schemas/auth"
import { Input, PasswordInput } from "../Input"

type Props = {
  control: Control<SigninSchema>
  setFocus: UseFormSetFocus<SigninSchema>
}

export const SigninControllers = ({ control, setFocus }: Props) => {
  return (
    <>
      <Controller
        name="email"
        control={control}
        render={({ field, fieldState }) => (
          <Input
            label="E-mail"
            icon={Mail}
            placeholder="voce@email.com"
            autoCapitalize="none"
            autoComplete="email"
            keyboardType="email-address"
            textContentType="emailAddress"
            enterKeyHint="next"
            error={fieldState.error?.message}
            ref={field.ref}
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            aria-disabled={field.disabled}
            onSubmitEditing={() => setFocus("password")}
          />
        )}
      />

      <Controller
        name="password"
        control={control}
        render={({ field, fieldState }) => (
          <PasswordInput
            label="Senha"
            placeholder="Sua senha"
            autoComplete="current-password"
            textContentType="password"
            enterKeyHint="done"
            submitBehavior="blurAndSubmit"
            error={fieldState.error?.message}
            ref={field.ref}
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            aria-disabled={field.disabled}
          />
        )}
      />
    </>
  )
}
