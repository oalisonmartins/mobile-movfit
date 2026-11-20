import { BottomSheet } from "@/components/common/BottomSheet"
import { Button } from "@/components/common/Button"
import { ControlledInput } from "@/components/common/Input"
import useChangePassword from "@/hooks/useChangePassword"

type Props = {
  visible: boolean
  onClose: () => void
}

export const PasswordSheet = ({ visible, onClose }: Props) => {
  const { control, isSubmitting, handleSubmit, onSubmit } = useChangePassword({
    onSuccess: onClose,
  })

  return (
    <BottomSheet visible={visible} onClose={onClose} title="Alterar senha">
      <ControlledInput
        control={control}
        name="currentPassword"
        label="Senha atual"
        secureTextEntry
        autoComplete="current-password"
      />
      <ControlledInput
        control={control}
        name="newPassword"
        label="Nova senha"
        secureTextEntry
        autoComplete="new-password"
        hint="Mínimo de 8 caracteres, com maiúscula, minúscula, número e símbolo"
      />
      <Button
        label="Salvar nova senha"
        onPress={handleSubmit(onSubmit)}
        loading={isSubmitting}
        fullWidth
      />
    </BottomSheet>
  )
}
