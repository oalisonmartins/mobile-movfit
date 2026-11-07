import { useState } from "react"
import { toast } from "sonner-native"
import { BottomSheet } from "@/components/common/BottomSheet"
import { Button } from "@/components/common/Button"
import { InfoNote } from "@/components/common/Feedback"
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
  const [error, setError] = useState<string>()

  const submit = () => {
    if (!current) return setError("Informe a senha atual")
    if (!PASSWORD_RULES.every(r => r.test(next))) return setError("A nova senha não atende aos requisitos")
    setError(undefined)
    change.mutate(
      { currentPassword: current, newPassword: next },
      {
        onSuccess: () => {
          toast.success("Senha alterada")
          setCurrent("")
          setNext("")
          onClose()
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
      <InfoNote tone="warning">A troca de senha ainda está em desenvolvimento.</InfoNote>
      <Button label="Salvar nova senha" onPress={submit} loading={change.isPending} fullWidth />
    </BottomSheet>
  )
}
