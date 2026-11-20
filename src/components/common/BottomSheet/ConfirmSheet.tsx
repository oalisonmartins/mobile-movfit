import { type ReactNode } from "react"
import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Button } from "@/components/common/Button"
import { BottomSheet } from "./BottomSheet"

type Props = {
  visible: boolean
  onClose: () => void
  onConfirm: () => void
  title: string
  description?: string
  confirmLabel?: string
  cancelLabel?: string
  destructive?: boolean
  loading?: boolean
  children?: ReactNode
}

export const ConfirmSheet = ({
  visible,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel = "Confirmar",
  cancelLabel = "Cancelar",
  destructive,
  loading,
  children,
}: Props) => {
  const {
    theme: { spacing },
  } = useUnistyles()

  return (
    <BottomSheet
      visible={visible}
      onClose={onClose}
      title={title}
      description={description}
    >
      {children}
      <View style={{ gap: spacing[2.5] }}>
        <Button
          label={confirmLabel}
          variant={destructive ? "destructive" : "primary"}
          onPress={onConfirm}
          loading={loading}
          fullWidth
        />
        <Button
          label={cancelLabel}
          variant="outline"
          onPress={onClose}
          fullWidth
        />
      </View>
    </BottomSheet>
  )
}
