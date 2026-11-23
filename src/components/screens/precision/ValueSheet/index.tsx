import { StyleSheet, View } from "react-native"
import { BottomSheet } from "@/components/common/BottomSheet"
import { Button } from "@/components/common/Button"
import { Input } from "@/components/common/Input"
import { spacing } from "@/constants/theme"
import { PRECISION_COPY } from "@/copies/screens/precision"

type Props = {
  visible: boolean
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
  visible,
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
}: Props) => (
  <BottomSheet
    visible={visible}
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
        loading={isSaving}
        disabled={isSaving || value.trim() === ""}
        onPress={onSave}
        fullWidth
      />
      <Button
        label={clearLabel}
        variant="ghost"
        disabled={isSaving}
        onPress={onClear}
        fullWidth
      />
    </View>
  </BottomSheet>
)

const styles = StyleSheet.create({
  actions: {
    gap: spacing[2],
  },
})
