import { BottomSheet } from "@/components/common/BottomSheet"
import { Button } from "@/components/common/Button"
import { Input } from "@/components/common/Input"
import { DIET_EDITOR_COPY } from "@/copies/screens/diet-editor"

const { rename: COPY } = DIET_EDITOR_COPY

type Props = {
  visible: boolean
  name: string
  onChangeName: (name: string) => void
  onSave: () => void
  onClose: () => void
}

export const RenameSheet = ({
  visible,
  name,
  onChangeName,
  onSave,
  onClose,
}: Props) => (
  <BottomSheet visible={visible} onClose={onClose} title={COPY.title}>
    <Input
      label={DIET_EDITOR_COPY.nameLabel}
      placeholder={DIET_EDITOR_COPY.namePlaceholder}
      value={name}
      autoFocus
      returnKeyType="done"
      onChangeText={onChangeName}
      onSubmitEditing={onSave}
    />
    <Button label={COPY.save} fullWidth onPress={onSave} />
  </BottomSheet>
)
