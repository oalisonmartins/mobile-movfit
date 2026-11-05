import { Mail, User } from "lucide-react-native"
import { Control, Controller, UseFormSetFocus } from "react-hook-form"
import { SignupSchema } from "@/schemas/auth"
import { Input, PasswordInput } from "../Input"

type Props = {
  control: Control<SignupSchema>
  setFocus: UseFormSetFocus<SignupSchema>
}

export const SignupControllers = ({ control, setFocus }: Props) => {
  return (
    <>
      <Controller
        name="name"
        control={control}
        render={({ field, fieldState }) => (
          <Input
            label="Nome"
            icon={User}
            placeholder="Como podemos te chamar"
            autoComplete="name"
            textContentType="name"
            autoCapitalize="words"
            enterKeyHint="next"
            onSubmitEditing={() => setFocus("email")}
            error={fieldState.error?.message}
            ref={field.ref}
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            aria-disabled={field.disabled}
          />
        )}
      />

      <Controller
        name="email"
        control={control}
        render={({ field, fieldState }) => (
          <Input
            label="E-mail"
            icon={Mail}
            placeholder="voce@email.com"
            autoComplete="email"
            textContentType="emailAddress"
            autoCapitalize="none"
            keyboardType="email-address"
            enterKeyHint="next"
            onSubmitEditing={() => setFocus("password")}
            error={fieldState.error?.message}
            ref={field.ref}
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            aria-disabled={field.disabled}
          />
        )}
      />

      <Controller
        name="password"
        control={control}
        render={({ field, fieldState }) => (
          <PasswordInput
            label="Senha"
            placeholder="Crie uma senha"
            autoComplete="new-password"
            textContentType="newPassword"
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
