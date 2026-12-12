import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { CLOCK_LENGTH } from "@/constants/diet-editor/meal-settings-sheet"
import { spacing } from "@/constants/theme"
import { BottomSheet } from "@/presentation/components/shared/bottom-sheet"
import { Button } from "@/presentation/components/shared/button"
import { Input } from "@/presentation/components/shared/input"
import { DIET_EDITOR_COPY } from "@/presentation/copies/screens/diet-editor"

const { mealSettings: COPY } = DIET_EDITOR_COPY

interface MealSettingsSheetProps {
  isVisible: boolean
  title: string
  time: string
  timeError?: string
  onChangeTime: (time: string) => void
  onSave: () => void
  onRemove: () => void
  onClose: () => void
}

export const MealSettingsSheet = ({
  isVisible,
  title,
  time,
  timeError,
  onChangeTime,
  onSave,
  onRemove,
  onClose,
}: MealSettingsSheetProps) => (
  <BottomSheet isVisible={isVisible} onClose={onClose} title={title}>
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
      <Button label={COPY.save} isFullWidth onPress={onSave} />

      <Button
        label={COPY.remove}
        variant="destructiveQuiet"
        isFullWidth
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
