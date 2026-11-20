import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { toast } from "sonner-native"
import { SigninSchema, signinSchema } from "@/schemas/auth"
import { authService } from "@/services/auth-service"

const useSignin = () => {
  const {
    control,
    handleSubmit,
    setFocus,
    formState: { isSubmitting },
  } = useForm<SigninSchema>({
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
      await authService.signin(data)
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Algo deu errado. Tente novamente.",
      )
    }
  }

  return {
    onSubmit,
    control,
    isSubmitting,
    handleSubmit,
    setFocus,
  }
}

export default useSignin
