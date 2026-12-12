import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { spacing } from "@/constants/theme"
import { BottomSheet } from "@/presentation/components/shared/bottom-sheet"
import { Button } from "@/presentation/components/shared/button"
import { Input } from "@/presentation/components/shared/input"
import { PRECISION_COPY } from "@/presentation/copies/screens/precision"

interface ValueSheetProps {
  isVisible: boolean
  title: string
  description: string
  inputLabel: string
  placeholder: string
  unit?: string
  value: string
  error?: string
  clearLabel: string
  isSaving: boolean
  onChangeText: (value: string) => void
  onSave: () => void
  onClear: () => void
  onClose: () => void
}

export const ValueSheet = ({
  isVisible,
  title,
  description,
  inputLabel,
  placeholder,
  unit,
  value,
  error,
  clearLabel,
  isSaving,
  onChangeText,
  onSave,
  onClear,
  onClose,
}: ValueSheetProps) => (
  <BottomSheet
    isVisible={isVisible}
    onClose={onClose}
    title={title}
    description={description}
  >
    <Input
      label={inputLabel}
      placeholder={placeholder}
      unit={unit}
      keyboardType="number-pad"
      value={value}
      onChangeText={onChangeText}
      error={error}
      returnKeyType="done"
      onSubmitEditing={onSave}
    />

    <View style={styles.actions}>
      <Button
        label={PRECISION_COPY.save}
        size="lg"
        isLoading={isSaving}
        isDisabled={isSaving || value.trim() === ""}
        onPress={onSave}
        isFullWidth
      />

      <Button
        label={clearLabel}
        variant="ghost"
        isDisabled={isSaving}
        onPress={onClear}
        isFullWidth
      />
    </View>
  </BottomSheet>
)

const styles = StyleSheet.create({
  actions: {
    gap: spacing[2],
  },
})
