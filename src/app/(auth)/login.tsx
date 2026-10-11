import { zodResolver } from "@hookform/resolvers/zod"
import { Link } from "expo-router"
import { Lock, Mail } from "lucide-react-native"
import { useForm } from "react-hook-form"
import { View } from "react-native"
import { toast } from "sonner-native"
import type { z } from "zod"

import { useSignin } from "@/api/auth"
import { AuthShell, SwitchLink } from "@/components/AuthShell"
import { Button } from "@/components/Button"
import { FormTextField } from "@/components/Form"
import { Text } from "@/components/Text"
import { signinSchema } from "@/lib/validation"
import { useTheme } from "@/theme/ThemeProvider"

type FormValues = z.input<typeof signinSchema>

export default function LoginScreen() {
  const { spacing } = useTheme()
  const signin = useSignin()
  const { control, handleSubmit } = useForm<FormValues>({
    resolver: zodResolver(signinSchema),
    defaultValues: { email: "", password: "" },
  })

  const onSubmit = handleSubmit(values =>
    signin.mutate(
      { email: values.email.trim().toLowerCase(), password: values.password },
      {
        onSuccess: () => toast.success("Bem-vindo de volta!"),
        onError: error => toast.error(error.message),
      },
    ),
  )

  return (
    <AuthShell title="Bem-vindo de volta" subtitle="Entre para ver seu treino de hoje, sua dieta e sua hidratação.">
      <View style={{ gap: spacing[3.5] }}>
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
          returnKeyType="next"
        />
        <FormTextField
          control={control}
          name="password"
          label="Senha"
          icon={Lock}
          placeholder="••••••••"
          secureTextEntry
          autoComplete="current-password"
          textContentType="password"
          returnKeyType="go"
          onSubmitEditing={onSubmit}
        />
        <Link href="/forgot-password" asChild>
          <Text
            variant="label"
            tone="brand"
            accessibilityRole="link"
            style={{ alignSelf: "flex-end", paddingVertical: spacing[1] }}
          >
            Esqueci a senha
          </Text>
        </Link>
        <Button
          label={signin.isPending ? "Entrando…" : "Entrar"}
          onPress={onSubmit}
          loading={signin.isPending}
          size="lg"
          fullWidth
        />
      </View>
      <SwitchLink label="Não tem conta?" action="Criar conta" href="/signup" />
    </AuthShell>
  )
}
