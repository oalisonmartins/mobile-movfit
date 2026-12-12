import { BottomSheet } from "@/presentation/components/shared/bottom-sheet"
import { Button } from "@/presentation/components/shared/button"
import { Input } from "@/presentation/components/shared/input"
import { DIET_EDITOR_COPY } from "@/presentation/copies/screens/diet-editor"

const { rename: COPY } = DIET_EDITOR_COPY

interface RenameSheetProps {
  isVisible: boolean
  name: string
  onChangeName: (name: string) => void
  onSave: () => void
  onClose: () => void
}

export const RenameSheet = ({
  isVisible,
  name,
  onChangeName,
  onSave,
  onClose,
}: RenameSheetProps) => (
  <BottomSheet isVisible={isVisible} onClose={onClose} title={COPY.title}>
    <Input
      label={DIET_EDITOR_COPY.nameLabel}
      placeholder={DIET_EDITOR_COPY.namePlaceholder}
      value={name}
      autoFocus
      returnKeyType="done"
      onChangeText={onChangeName}
      onSubmitEditing={onSave}
    />

    <Button label={COPY.save} isFullWidth onPress={onSave} />
  </BottomSheet>
)
