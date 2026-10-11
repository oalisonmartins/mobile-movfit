import { zodResolver } from "@hookform/resolvers/zod"
import { Check, Circle, Lock, Mail, User } from "lucide-react-native"
import { useForm, useWatch } from "react-hook-form"
import { View } from "react-native"
import { toast } from "sonner-native"
import type { z } from "zod"

import { useSignup } from "@/api/auth"
import { AuthShell, SwitchLink } from "@/components/AuthShell"
import { Button } from "@/components/Button"
import { FormTextField } from "@/components/Form"
import { Text } from "@/components/Text"
import { PASSWORD_RULES, signupSchema } from "@/lib/validation"
import { useTheme } from "@/theme/ThemeProvider"

type FormValues = z.input<typeof signupSchema>

export default function SignupScreen() {
  const { spacing } = useTheme()
  const signup = useSignup()
  const { control, handleSubmit } = useForm<FormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: { name: "", email: "", password: "" },
    mode: "onTouched",
  })
  const password = useWatch({ control, name: "password" }) ?? ""

  const onSubmit = handleSubmit(values =>
    signup.mutate(
      { name: values.name.trim(), email: values.email.trim().toLowerCase(), password: values.password },
      {
        onSuccess: () => toast.success("Conta criada! Vamos configurar seu perfil."),
        onError: error => toast.error(error.message),
      },
    ),
  )

  return (
    <AuthShell title="Crie sua conta" subtitle="Em quatro passos calculamos suas calorias, macros e meta de água.">
      <View style={{ gap: spacing[3.5] }}>
        <FormTextField
          control={control}
          name="name"
          label="Nome"
          icon={User}
          placeholder="Como podemos te chamar"
          autoComplete="name"
          textContentType="name"
          autoCapitalize="words"
        />
        <FormTextField
          control={control}
          name="email"
          label="E-mail"
          icon={Mail}
          placeholder="voce@email.com"
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
          textContentType="emailAddress"
        />
        <FormTextField
          control={control}
          name="password"
          label="Senha"
          icon={Lock}
          placeholder="••••••••"
          secureTextEntry
          autoComplete="new-password"
          textContentType="newPassword"
        />
        <PasswordRules password={password} />
        <Button
          label={signup.isPending ? "Criando conta…" : "Criar conta e continuar"}
          onPress={onSubmit}
          loading={signup.isPending}
          size="lg"
          fullWidth
        />
      </View>
      <SwitchLink label="Já tem conta?" action="Entrar" href="/login" />
    </AuthShell>
  )
}

/** Checklist das regras de senha em tempo real */
function PasswordRules({ password }: { password: string }) {
  const { colors, radii, spacing, sizes } = useTheme()
  const r = colors.auth.passwordRule
  return (
    <View
      accessibilityLabel="Requisitos da senha"
      style={{ backgroundColor: r.background, borderRadius: radii.lg, padding: spacing[3], gap: spacing[1.5] }}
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
            <Icon size={sizes.icon.xs} color={ok ? r.okIcon : r.pendingIcon} strokeWidth={ok ? 3 : 2} />
            <Text variant="caption" color={ok ? r.ok : r.pending}>
              {rule.label}
            </Text>
          </View>
        )
      })}
    </View>
  )
}
