import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { CLOCK_LENGTH } from "@/presentation/constants/diet-editor/meal-settings-sheet"
import { DIET_EDITOR_COPY } from "@/presentation/copies/screens/diet-editor"
import { BottomSheet } from "@/shared/components/bottom-sheet"
import { Button } from "@/shared/components/button"
import { Input } from "@/shared/components/input"
import { spacing } from "@/shared/theme"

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

export function MealSettingsSheet({
  isVisible,
  title,
  time,
  timeError,
  onChangeTime,
  onSave,
  onRemove,
  onClose,
}: MealSettingsSheetProps) {
  return (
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
}

const styles = StyleSheet.create({
  actions: {
    gap: spacing[1],
  },
})
