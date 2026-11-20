import { BottomSheet } from "@/components/common/BottomSheet"
import { SetTypePicker } from "@/components/common/SetTypePicker"
import type { SetTypeOption } from "@/types/set-type"

type Props = {
  visible: boolean
  setLabel: string
  exerciseName: string
  selectedId: string
  onClose: () => void
  onSelect: (typeId: string) => void
  onRemoveCustom: (option: SetTypeOption) => void
}

export const SetTypeSheet = ({
  visible,
  setLabel,
  exerciseName,
  selectedId,
  onClose,
  onSelect,
  onRemoveCustom,
}: Props) => (
  <BottomSheet
    visible={visible}
    onClose={onClose}
    title={setLabel ? `Tipo da série ${setLabel}` : "Tipo da série"}
    description={exerciseName}
  >
    <SetTypePicker
      isVisible={visible}
      selectedId={selectedId}
      onSelect={onSelect}
      onRemoveCustom={onRemoveCustom}
    />
  </BottomSheet>
)
