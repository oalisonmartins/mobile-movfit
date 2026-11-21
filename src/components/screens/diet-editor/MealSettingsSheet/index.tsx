import { StyleSheet, View } from "react-native"
import { BottomSheet } from "@/components/common/BottomSheet"
import { Button } from "@/components/common/Button"
import { Input } from "@/components/common/Input"
import { spacing } from "@/constants/theme"
import { DIET_EDITOR_COPY } from "@/copies/screens/diet-editor"

const { mealSettings: COPY } = DIET_EDITOR_COPY
const CLOCK_LENGTH = 5

type Props = {
  visible: boolean
  title: string
  time: string
  timeError?: string
  onChangeTime: (time: string) => void
  onSave: () => void
  onRemove: () => void
  onClose: () => void
}

export const MealSettingsSheet = ({
  visible,
  title,
  time,
  timeError,
  onChangeTime,
  onSave,
  onRemove,
  onClose,
}: Props) => (
  <BottomSheet visible={visible} onClose={onClose} title={title}>
    <Input
      label={COPY.timeLabel}
      placeholder={COPY.timePlaceholder}
      keyboardType="number-pad"
      maxLength={CLOCK_LENGTH}
      value={time}
      error={timeError}
      onChangeText={onChangeTime}
      onSubmitEditing={onSave}
    />
    <View style={styles.actions}>
      <Button label={COPY.save} fullWidth onPress={onSave} />
      <Button
        label={COPY.remove}
        variant="destructiveQuiet"
        fullWidth
        onPress={onRemove}
      />
    </View>
  </BottomSheet>
)

const styles = StyleSheet.create({
  actions: {
    gap: spacing[1],
  },
})
