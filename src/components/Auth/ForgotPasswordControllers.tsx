import { Mail } from "lucide-react-native"
import { Control, Controller } from "react-hook-form"
import { ForgotPasswordSchema } from "@/schemas/auth"
import { Input } from "../Input"

type Props = {
  control: Control<ForgotPasswordSchema>
}

export const ForgotPasswordControllers = ({ control }: Props) => {
  return (
    <Controller
      control={control}
      name="email"
      render={({ field, fieldState }) => (
        <Input
          label="E-mail"
          icon={Mail}
          placeholder="voce@email.com"
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
          textContentType="emailAddress"
          enterKeyHint="done"
          submitBehavior="blurAndSubmit"
          ref={field.ref}
          aria-disabled={field.disabled}
          value={field.value}
          onChangeText={field.onChange}
          onBlur={field.onBlur}
          error={fieldState.error?.message}
        />
      )}
    />
  )
}
