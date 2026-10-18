import { zodResolver } from "@hookform/resolvers/zod"
import { Link } from "expo-router"
import { Lock, Mail } from "lucide-react-native"
import { Controller, useForm } from "react-hook-form"
import { View } from "react-native"
import { toast } from "sonner-native"
import type { z } from "zod"
import { AuthShell, SwitchLink } from "@/components/AuthShell"
import { Button } from "@/components/Button"
import { Input } from "@/components/Input"
import { Text } from "@/components/Text"
import { useAuth } from "@/contexts/auth"
import { useTheme } from "@/contexts/theme"
import { signinSchema } from "@/schemas/auth"

type FormValues = z.input<typeof signinSchema>

export default function LoginScreen() {
  const { spacing } = useTheme()
  const { signin, isLoading } = useAuth()

  const { control, handleSubmit, setFocus } = useForm<FormValues>({
    resolver: zodResolver(signinSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  })

  const onSubmit = async (values: FormValues) => {
    try {
      await signin(values)
      toast.success("Bem-vindo de volta!")
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Algo deu errado. Tente novamente.")
    }
  }

  return (
    <AuthShell title="Bem-vindo de volta" subtitle="Entre para ver seu treino de hoje, sua dieta e sua hidratação.">
      <View style={{ gap: spacing[3.5] }}>
        <Controller
          name="email"
          control={control}
          render={({ field, fieldState }) => (
            <Input
              placeholder="example@email.com"
              autoCapitalize="none"
              autoComplete="email"
              keyboardType="email-address"
              textContentType="emailAddress"
              returnKeyType="next"
              error={fieldState.error?.message}
              icon={Mail}
              label="E-mail"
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
              placeholder="********"
              secureTextEntry
              autoComplete="current-password"
              textContentType="password"
              returnKeyType="done"
              label="Senha"
              icon={Lock}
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
          label={isLoading ? "Entrando…" : "Entrar"}
          onPress={handleSubmit(onSubmit)}
          loading={isLoading}
          size="lg"
          fullWidth
        />
      </View>

      <SwitchLink label="Não tem conta?" action="Criar conta" href="/signup" />
    </AuthShell>
  )
}
