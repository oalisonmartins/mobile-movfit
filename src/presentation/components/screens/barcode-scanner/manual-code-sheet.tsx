import { MAX_BARCODE_LENGTH } from "@/constants/barcode-scanner/manual-code-sheet"
import { BottomSheet } from "@/presentation/components/shared/bottom-sheet"
import { Button } from "@/presentation/components/shared/button"
import { Input } from "@/presentation/components/shared/input"
import { BARCODE_SCANNER_COPY } from "@/presentation/copies/screens/barcode-scanner"

const { manual: COPY } = BARCODE_SCANNER_COPY

interface ManualCodeSheetProps {
  isVisible: boolean
  value: string
  error?: string
  onChangeText: (value: string) => void
  onSubmit: () => void
  onClose: () => void
}

export const ManualCodeSheet = ({
  isVisible,
  value,
  error,
  onChangeText,
  onSubmit,
  onClose,
}: ManualCodeSheetProps) => (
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
