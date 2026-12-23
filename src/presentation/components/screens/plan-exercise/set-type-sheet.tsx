import { SetTypePicker } from "@/presentation/components/set-type-picker"
import { BottomSheet } from "@/shared/components/bottom-sheet"
import { Button } from "@/shared/components/button"
import type { SetTypeOption } from "@/shared/contracts/workout"

interface SetTypeSheetProps {
  isVisible: boolean
  title: string
  description: string
  selectedId: string
  canRemoveSet: boolean
  removeSetLabel: string
  onClose: () => void
  onSelect: (typeId: string) => void
  onRemoveCustom: (option: SetTypeOption) => void
  onRemoveSet: () => void
}

export function SetTypeSheet({
  isVisible,
  title,
  description,
  selectedId,
  canRemoveSet,
  removeSetLabel,
  onClose,
  onSelect,
  onRemoveCustom,
  onRemoveSet,
}: SetTypeSheetProps) {
  return (
    <BottomSheet
      isVisible={isVisible}
      onClose={onClose}
      title={title}
      description={description}
    >
      <SetTypePicker
        isVisible={isVisible}
        selectedId={selectedId}
        onSelect={onSelect}
        onRemoveCustom={onRemoveCustom}
      />

      {canRemoveSet && (
        <Button
          label={removeSetLabel}
          variant="destructiveQuiet"
          isFullWidth
          onPress={onRemoveSet}
        />
      )}
    </BottomSheet>
  )
}
