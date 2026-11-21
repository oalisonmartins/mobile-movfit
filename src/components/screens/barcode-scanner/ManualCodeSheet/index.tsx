import { BottomSheet } from "@/components/common/BottomSheet"
import { Button } from "@/components/common/Button"
import { Input } from "@/components/common/Input"
import { BARCODE_SCANNER_COPY } from "@/copies/screens/barcode-scanner"

const { manual: COPY } = BARCODE_SCANNER_COPY
const MAX_BARCODE_LENGTH = 14

type Props = {
  visible: boolean
  value: string
  error?: string
  onChangeText: (value: string) => void
  onSubmit: () => void
  onClose: () => void
}

export const ManualCodeSheet = ({
  visible,
  value,
  error,
  onChangeText,
  onSubmit,
  onClose,
}: Props) => (
  <BottomSheet
    visible={visible}
    onClose={onClose}
    title={COPY.title}
    description={COPY.description}
  >
    <Input
      label={COPY.label}
      placeholder={COPY.placeholder}
      keyboardType="number-pad"
      maxLength={MAX_BARCODE_LENGTH}
      value={value}
      error={error}
      autoFocus
      onChangeText={onChangeText}
      onSubmitEditing={onSubmit}
    />
    <Button label={COPY.submit} fullWidth onPress={onSubmit} />
  </BottomSheet>
)
