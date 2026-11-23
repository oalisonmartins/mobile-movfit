import { StyleSheet, View } from "react-native"
import { BottomSheet } from "@/components/common/BottomSheet"
import { Button } from "@/components/common/Button"
import { OptionCard } from "@/components/common/OptionCard"
import { spacing } from "@/constants/theme"
import { PRECISION_COPY } from "@/copies/screens/precision"

export type ChoiceSheetOption = {
  value: string
  label: string
  description?: string
}

type Props = {
  visible: boolean
  title: string
  description: string
  options: ChoiceSheetOption[]
  value: string | null
  isSaving: boolean
  onSelect: (value: string | null) => void
  onClose: () => void
}

export const ChoiceSheet = ({
  visible,
  title,
  description,
  options,
  value,
  isSaving,
  onSelect,
  onClose,
}: Props) => (
  <BottomSheet
    visible={visible}
    onClose={onClose}
    title={title}
    description={description}
  >
    <View accessibilityRole="radiogroup" style={styles.options}>
      {options.map(option => (
        <OptionCard.Root
          key={option.value}
          layout="row"
          isSelected={value === option.value}
          onPress={() => onSelect(option.value)}
          accessibilityLabel={[option.label, option.description]
            .filter(Boolean)
            .join(". ")}
        >
          <OptionCard.Texts>
            <OptionCard.Title>{option.label}</OptionCard.Title>
            {option.description ? (
              <OptionCard.Description>
                {option.description}
              </OptionCard.Description>
            ) : null}
          </OptionCard.Texts>
        </OptionCard.Root>
      ))}
    </View>
    <Button
      label={PRECISION_COPY.unknown}
      variant="ghost"
      loading={isSaving}
      disabled={isSaving}
      onPress={() => onSelect(null)}
      fullWidth
    />
  </BottomSheet>
)

const styles = StyleSheet.create({
  options: {
    gap: spacing[2],
  },
})
