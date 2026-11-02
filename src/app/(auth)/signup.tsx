import { zodResolver } from "@hookform/resolvers/zod"
import { Mail, User } from "lucide-react-native"
import { useState } from "react"
import { Controller, useForm } from "react-hook-form"
import { toast } from "sonner-native"
import type { z } from "zod"
import { Auth } from "@/components/Auth"
import { Button } from "@/components/Button"
import { Input, PasswordInput } from "@/components/Input"
import { useAuth } from "@/contexts/auth"
import { useTheme } from "@/contexts/theme"
import { signupSchema } from "@/schemas/auth"

type FormValues = z.input<typeof signupSchema>

export default function SignupScreen() {
  const { spacing, sizes } = useTheme()
  const { signup, isLoading } = useAuth()
  const [passwordRulesHeight, setPasswordRulesHeight] = useState(0)

  const { control, watch, handleSubmit, setFocus } = useForm<FormValues>({
    resolver: zodResolver(signupSchema),
    mode: "onSubmit",
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  })

  const password = watch("password")

  const onSubmit = async (values: FormValues) => {
    try {
      await signup(values)
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Algo deu errado. Tente novamente.")
    }
  }

  return (
    <Auth.Root keyboardBottomOffset={sizes.input.height / 2 + spacing[4] + passwordRulesHeight + spacing[4]}>
      <Auth.Header
        title="Crie sua conta"
        subtitle="Leva menos de um minuto. Depois, três passos rápidos para calcular suas metas."
      />

      <Auth.Panel>
        <Auth.Form>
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
                error={fieldState.error?.message}
                ref={field.ref}
                value={field.value}
                onChangeText={field.onChange}
                onBlur={field.onBlur}
                aria-disabled={field.disabled}
                onSubmitEditing={() => setFocus("email")}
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
                placeholder="Crie uma senha"
                autoComplete="new-password"
                textContentType="newPassword"
                enterKeyHint="done"
                error={fieldState.error?.message}
                ref={field.ref}
                value={field.value}
                onChangeText={field.onChange}
                onBlur={field.onBlur}
                aria-disabled={field.disabled}
              />
            )}
          />

          <Auth.PasswordRules
            password={password}
            onLayout={event => setPasswordRulesHeight(event.nativeEvent.layout.height)}
          />

          <Button
            label={isLoading ? "Criando conta…" : "Criar conta"}
            onPress={handleSubmit(onSubmit)}
            loading={isLoading}
            size="lg"
            fullWidth
          />
        </Auth.Form>

        <Auth.SwitchLink label="Já tem conta?" action="Entrar" href="/signin" />
      </Auth.Panel>
    </Auth.Root>
  )
}
