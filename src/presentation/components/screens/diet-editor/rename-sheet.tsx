import { DIET_EDITOR_COPY } from "@/presentation/copies/screens/diet-editor"
import { BottomSheet } from "@/shared/components/bottom-sheet"
import { Button } from "@/shared/components/button"
import { Input } from "@/shared/components/input"

const { rename: COPY } = DIET_EDITOR_COPY

interface RenameSheetProps {
  isVisible: boolean
  name: string
  onChangeName: (name: string) => void
  onSave: () => void
  onClose: () => void
}

export function RenameSheet({
  isVisible,
  name,
  onChangeName,
  onSave,
  onClose,
}: RenameSheetProps) {
  return (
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
}
