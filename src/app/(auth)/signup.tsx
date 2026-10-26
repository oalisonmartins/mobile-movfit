import { zodResolver } from "@hookform/resolvers/zod"
import { Check, Circle, Lock, Mail, User } from "lucide-react-native"
import { useState } from "react"
import { Controller, useForm } from "react-hook-form"
import { View, ViewProps } from "react-native"
import { toast } from "sonner-native"
import type { z } from "zod"
import { AuthShell, SwitchLink } from "@/components/AuthShell"
import { Button } from "@/components/Button"
import { Input } from "@/components/Input"
import { Text } from "@/components/Text"
import { PASSWORD_RULES } from "@/constants/password-rules"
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
      toast.success("Bem-vindo!")
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Algo deu errado. Tente novamente.")
    }
  }

  return (
    <AuthShell
      title="Crie sua conta"
      subtitle="Em quatro passos calculamos suas calorias, macros e meta de água."
      // Do cursor (centro do campo) até o fim das regras de senha, que ficam logo abaixo dele.
      keyboardBottomOffset={sizes.input.height / 2 + spacing[3.5] + passwordRulesHeight + spacing[4]}
    >
      <View style={{ gap: spacing[3.5] }}>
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
              placeholder="example@email.com"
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
            <Input
              label="Senha"
              icon={Lock}
              placeholder="********"
              autoComplete="new-password"
              textContentType="newPassword"
              autoCapitalize="none"
              enterKeyHint="done"
              secureTextEntry
              error={fieldState.error?.message}
              ref={field.ref}
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              aria-disabled={field.disabled}
              onSubmitEditing={e => e.target.blur()}
            />
          )}
        />

        <PasswordRules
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
      </View>

      <SwitchLink label="Já tem conta?" action="Entrar" href="/signin" />
    </AuthShell>
  )
}

function PasswordRules({ password, onLayout }: { password: string; onLayout: ViewProps["onLayout"] }) {
  const { colors, radii, spacing, sizes } = useTheme()
  const ruleColors = colors.auth.passwordRule

  return (
    <View
      onLayout={onLayout}
      accessibilityLabel="Requisitos da senha"
      style={{ backgroundColor: ruleColors.background, borderRadius: radii.lg, padding: spacing[3], gap: spacing[1.5] }}
    >
      {PASSWORD_RULES.map(rule => {
        const ok = rule.test(password)
        const Icon = ok ? Check : Circle

        return (
          <View
            key={rule.id}
            accessible
            accessibilityLabel={`${rule.label}: ${ok ? "atendido" : "pendente"}`}
            style={{ flexDirection: "row", alignItems: "center", gap: spacing[2] }}
          >
            <Icon
              size={sizes.icon.xs}
              color={ok ? ruleColors.okIcon : ruleColors.pendingIcon}
              strokeWidth={ok ? 3 : 2}
            />

            <Text variant="caption" color={ok ? ruleColors.ok : ruleColors.pending}>
              {rule.label}
            </Text>
          </View>
        )
      })}
    </View>
  )
}
