import { BottomSheet } from "@/components/common/BottomSheet"
import { Button } from "@/components/common/Button"
import { SetTypePicker } from "@/components/common/SetTypePicker"
import type { SetTypeOption } from "@/types/set-type"

type Props = {
  visible: boolean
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
  visible,
  title,
  description,
  selectedId,
  canRemoveSet,
  removeSetLabel,
  onClose,
  onSelect,
  onRemoveCustom,
  onRemoveSet,
}: Props) => (
  <BottomSheet
    visible={visible}
    onClose={onClose}
    title={title}
    description={description}
  >
    <SetTypePicker
      isVisible={visible}
      selectedId={selectedId}
      onSelect={onSelect}
      onRemoveCustom={onRemoveCustom}
    />
    {canRemoveSet ? (
      <Button
        label={removeSetLabel}
        variant="destructiveQuiet"
        fullWidth
        onPress={onRemoveSet}
      />
    ) : null}
  </BottomSheet>
)
