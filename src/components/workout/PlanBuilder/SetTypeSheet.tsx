import { BottomSheet } from "@/components/BottomSheet"
import type { SetTypeOption } from "@/types/set-type"
import { SetTypePicker } from "../SetTypePicker"

interface SetTypeSheetProps {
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
}: SetTypeSheetProps) => (
  <BottomSheet
    visible={visible}
    onClose={onClose}
    title={setLabel ? `Tipo da série ${setLabel}` : "Tipo da série"}
    description={exerciseName}
  >
    <SetTypePicker isVisible={visible} selectedId={selectedId} onSelect={onSelect} onRemoveCustom={onRemoveCustom} />
  </BottomSheet>
)
