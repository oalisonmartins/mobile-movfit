import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { useUnistyles } from "react-native-unistyles"
import { toast } from "sonner-native"
import { Button } from "@/components/common/Button"
import { Auth } from "@/components/screens/Auth"
import { useAuth } from "@/contexts/auth"
import { SignupSchema, signupSchema } from "@/schemas/auth"

const SignupScreen = () => {
  const {
    theme: { spacing, sizes },
  } = useUnistyles()
  const { signup, isLoading } = useAuth()
  const [passwordRulesHeight, setPasswordRulesHeight] = useState(0)

  const { control, watch, handleSubmit, setFocus } = useForm<SignupSchema>({
    resolver: zodResolver(signupSchema),
    reValidateMode: "onChange",
    mode: "onSubmit",
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  })

  const password = watch("password")

  const onSubmit = async (data: SignupSchema) => {
    try {
      await signup(data)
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
          <Auth.SignupFields control={control} setFocus={setFocus} />

          <Auth.PasswordRules
            password={password}
            onLayout={({ nativeEvent }) => setPasswordRulesHeight(nativeEvent.layout.height)}
          />

          <Button label="Criar conta" size="lg" fullWidth loading={isLoading} onPress={handleSubmit(onSubmit)} />
        </Auth.Form>

        <Auth.SwitchLink label="Já tem conta?" action="Entrar" href="/(auth)/signin" />
      </Auth.Panel>
    </Auth.Root>
  )
}

export default SignupScreen
