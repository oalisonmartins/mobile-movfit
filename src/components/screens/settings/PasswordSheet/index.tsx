import { useState } from "react"
import { toast } from "sonner-native"
import { ApiError } from "@/api/errors"
import { BottomSheet } from "@/components/common/BottomSheet"
import { Button } from "@/components/common/Button"
import { Input } from "@/components/common/Input"
import { PASSWORD_RULES } from "@/constants/password-rules"
import { useChangePassword } from "@/hooks/mutations/auth/use-change-password"

type Props = {
  visible: boolean
  onClose: () => void
}

export const PasswordSheet = ({ visible, onClose }: Props) => {
  const change = useChangePassword()
  const [current, setCurrent] = useState("")
  const [next, setNext] = useState("")
  const [currentError, setCurrentError] = useState<string>()
  const [error, setError] = useState<string>()

  const submit = () => {
    setCurrentError(undefined)
    setError(undefined)
    if (!current) return setCurrentError("Informe a senha atual")
    if (!PASSWORD_RULES.every(r => r.test(next))) return setError("A nova senha não atende aos requisitos")
    change.mutate(
      { currentPassword: current, newPassword: next },
      {
        onSuccess: () => {
          toast.success("Senha alterada")
          setCurrent("")
          setNext("")
          onClose()
        },
        onError: err => {
          if (err instanceof ApiError && err.code === "INCORRECT_CURRENT_PASSWORD") {
            return setCurrentError(err.message)
          }

          toast.error(err instanceof Error ? err.message : "Não foi possível alterar a senha. Tente novamente.")
        },
      },
    )
  }

  return (
    <BottomSheet visible={visible} onClose={onClose} title="Alterar senha">
      <Input
        label="Senha atual"
        secureTextEntry
        value={current}
        onChangeText={setCurrent}
        autoComplete="current-password"
        error={currentError}
      />
      <Input
        label="Nova senha"
        secureTextEntry
        value={next}
        onChangeText={setNext}
        autoComplete="new-password"
        hint="Mínimo de 8 caracteres, com maiúscula, minúscula, número e símbolo"
        error={error}
      />
      <Button label="Salvar nova senha" onPress={submit} loading={change.isPending} fullWidth />
    </BottomSheet>
  )
}
