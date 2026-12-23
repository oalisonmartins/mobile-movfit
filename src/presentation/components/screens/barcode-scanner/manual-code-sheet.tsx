import { MAX_BARCODE_LENGTH } from "@/presentation/constants/barcode-scanner/manual-code-sheet"
import { BARCODE_SCANNER_COPY } from "@/presentation/copies/screens/barcode-scanner"
import { BottomSheet } from "@/shared/components/bottom-sheet"
import { Button } from "@/shared/components/button"
import { Input } from "@/shared/components/input"

const { manual: COPY } = BARCODE_SCANNER_COPY

interface ManualCodeSheetProps {
  isVisible: boolean
  value: string
  error?: string
  onChangeText: (value: string) => void
  onSubmit: () => void
  onClose: () => void
}

export function ManualCodeSheet({
  isVisible,
  value,
  error,
  onChangeText,
  onSubmit,
  onClose,
}: ManualCodeSheetProps) {
  return (
    <BottomSheet
      isVisible={isVisible}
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

      <Button label={COPY.submit} isFullWidth onPress={onSubmit} />
    </BottomSheet>
  )
}
