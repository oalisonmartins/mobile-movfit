import { zodResolver } from "@hookform/resolvers/zod"
import { router } from "expo-router"
import { Mail } from "lucide-react-native"
import { Controller, useForm } from "react-hook-form"
import { View } from "react-native"
import { toast } from "sonner-native"
import { z } from "zod"
import { AuthShell, SwitchLink } from "@/components/AuthShell"
import { Button } from "@/components/Button"
import { InfoNote } from "@/components/Feedback"
import { Input } from "@/components/Input"
import { useTheme } from "@/contexts/theme"
import { useForgotPassword } from "@/hooks/mutations/auth/use-forgot-password"

const schema = z.object({ email: z.email("Informe um e-mail válido") })
type Schema = z.infer<typeof schema>

const ForgotPasswordScreen = () => {
  const { spacing } = useTheme()
  const { mutateAsync: forgotPassword, isPending } = useForgotPassword()

  const { control, handleSubmit } = useForm<Schema>({
    resolver: zodResolver(schema),
    reValidateMode: "onSubmit",
    defaultValues: {
      email: "",
    },
  })

  const onSubmit = async ({ email }: Schema) => {
    try {
      await forgotPassword({ email })
      toast.success("O link para a redefinição da senha foi enviado no e-mail informado.")

      router.back()
    } catch (error) {
      toast.error((error as Error).message)
    }
  }

  return (
    <AuthShell title="Esqueci a senha" subtitle="Informe seu e-mail e enviaremos um link para criar uma nova senha.">
      <View style={{ gap: spacing[3.5] }}>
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
              ref={field.ref}
              aria-disabled={field.disabled}
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              error={fieldState.error?.message}
            />
          )}
        />

        <InfoNote tone="warning">A recuperação de senha ainda está em desenvolvimento.</InfoNote>

        <Button label="Enviar link" onPress={() => handleSubmit(onSubmit)} loading={isPending} size="lg" fullWidth />
      </View>

      <SwitchLink label="Lembrou a senha?" action="Entrar" href="/signin" />
    </AuthShell>
  )
}

export default ForgotPasswordScreen
