import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { PRECISION_COPY } from "@/presentation/copies/screens/precision"
import { BottomSheet } from "@/shared/components/bottom-sheet"
import { Button } from "@/shared/components/button"
import { Input } from "@/shared/components/input"
import { spacing } from "@/shared/theme"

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

export function ValueSheet({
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
}: ValueSheetProps) {
  return (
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
}

const styles = StyleSheet.create({
  actions: {
    gap: spacing[2],
  },
})
