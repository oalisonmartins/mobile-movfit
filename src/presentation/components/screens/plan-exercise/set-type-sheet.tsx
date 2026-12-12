import type { SetTypeOption } from "@/domain/types/set-type"
import { BottomSheet } from "@/presentation/components/shared/bottom-sheet"
import { Button } from "@/presentation/components/shared/button"
import { SetTypePicker } from "@/presentation/components/shared/set-type-picker"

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

export const SetTypeSheet = ({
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
}: SetTypeSheetProps) => (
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
