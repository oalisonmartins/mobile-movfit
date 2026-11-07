import { zodResolver } from "@hookform/resolvers/zod"
import { Link } from "expo-router"
import { useForm } from "react-hook-form"
import { useUnistyles } from "react-native-unistyles"
import { toast } from "sonner-native"
import { Button } from "@/components/common/Button"
import { Text } from "@/components/common/Text"
import { Auth } from "@/components/screens/Auth"
import { useAuth } from "@/contexts/auth"
import { SigninSchema, signinSchema } from "@/schemas/auth"

const SigninScreen = () => {
  const {
    theme: { spacing },
  } = useUnistyles()
  const { signin, isLoading } = useAuth()

  const { control, handleSubmit, setFocus } = useForm<SigninSchema>({
    resolver: zodResolver(signinSchema),
    reValidateMode: "onChange",
    mode: "onSubmit",
    defaultValues: {
      email: "",
      password: "",
    },
  })

  const onSubmit = async (data: SigninSchema) => {
    try {
      await signin(data)
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Algo deu errado. Tente novamente.")
    }
  }

  return (
    <Auth.Root>
      <Auth.Header title="Que bom te ver de novo" subtitle="Entre para continuar de onde parou." />

      <Auth.Panel>
        <Auth.Form>
          <Auth.SigninFields control={control} setFocus={setFocus} />

          <Link href="/(auth)/forgot-password" asChild>
            <Text
              variant="label"
              tone="brand"
              accessibilityRole="link"
              style={{ alignSelf: "flex-end", paddingVertical: spacing[1] }}
            >
              Esqueci a senha
            </Text>
          </Link>

          <Button label="Entrar" size="lg" fullWidth loading={isLoading} onPress={handleSubmit(onSubmit)} />
        </Auth.Form>

        <Auth.SwitchLink label="Ainda não tem conta?" action="Criar conta" href="/(auth)/signup" />
      </Auth.Panel>
    </Auth.Root>
  )
}

export default SigninScreen
