import { zodResolver } from "@hookform/resolvers/zod"
import { Link } from "expo-router"
import { Mail } from "lucide-react-native"
import { Controller, useForm } from "react-hook-form"
import { toast } from "sonner-native"
import type { z } from "zod"
import { Auth } from "@/components/Auth"
import { Button } from "@/components/Button"
import { Input, PasswordInput } from "@/components/Input"
import { Text } from "@/components/Text"
import { useAuth } from "@/contexts/auth"
import { useTheme } from "@/contexts/theme"
import { signinSchema } from "@/schemas/auth"

type FormValues = z.input<typeof signinSchema>

export default function SigninScreen() {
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
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Algo deu errado. Tente novamente.")
    }
  }

  return (
    <Auth.Root>
      <Auth.Header title="Que bom te ver de novo" subtitle="Entre para continuar de onde parou." />

      <Auth.Panel>
        <Auth.Form>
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
                enterKeyHint="go"
                error={fieldState.error?.message}
                ref={field.ref}
                value={field.value}
                onChangeText={field.onChange}
                onBlur={field.onBlur}
                aria-disabled={field.disabled}
                onSubmitEditing={() => handleSubmit(onSubmit)()}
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
        </Auth.Form>

        <Auth.SwitchLink label="Ainda não tem conta?" action="Criar conta" href="/signup" />
      </Auth.Panel>
    </Auth.Root>
  )
}
