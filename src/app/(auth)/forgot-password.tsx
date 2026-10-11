import { zodResolver } from "@hookform/resolvers/zod"
import { router } from "expo-router"
import { Mail } from "lucide-react-native"
import { useForm } from "react-hook-form"
import { View } from "react-native"
import { toast } from "sonner-native"
import { z } from "zod"

import { useForgotPassword } from "@/api/auth"
import { AuthShell, SwitchLink } from "@/components/AuthShell"
import { Button } from "@/components/Button"
import { InfoNote } from "@/components/Feedback"
import { FormTextField } from "@/components/Form"
import { useTheme } from "@/theme/ThemeProvider"

const schema = z.object({ email: z.email("Informe um e-mail válido") })

// TODO(api): recuperação de senha ainda não existe no backend (mock)
export default function ForgotPasswordScreen() {
  const { spacing } = useTheme()
  const forgot = useForgotPassword()
  const { control, handleSubmit } = useForm<z.input<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { email: "" },
  })

  const onSubmit = handleSubmit(({ email }) =>
    forgot.mutate(email, {
      onSuccess: () => {
        toast.success("Se o e-mail existir, enviaremos um link para redefinir a senha.")
        router.back()
      },
    }),
  )

  return (
    <AuthShell title="Esqueci a senha" subtitle="Informe seu e-mail e enviaremos um link para criar uma nova senha.">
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
        />
        <InfoNote tone="warning">A recuperação de senha ainda está em desenvolvimento.</InfoNote>
        <Button label="Enviar link" onPress={onSubmit} loading={forgot.isPending} size="lg" fullWidth />
      </View>
      <SwitchLink label="Lembrou a senha?" action="Entrar" href="/login" />
    </AuthShell>
  )
}
