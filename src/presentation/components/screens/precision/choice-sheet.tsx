import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { spacing } from "@/constants/theme"
import { ChoiceSheetOption } from "@/domain/types/precision"
import { BottomSheet } from "@/presentation/components/shared/bottom-sheet"
import { Button } from "@/presentation/components/shared/button"
import { OptionCard } from "@/presentation/components/shared/option-card"
import { PRECISION_COPY } from "@/presentation/copies/screens/precision"

interface ChoiceSheetProps {
  isVisible: boolean
  title: string
  description: string
  options: ChoiceSheetOption[]
  value: string | null
  isSaving: boolean
  onSelect: (value: string | null) => void
  onClose: () => void
}

export const ChoiceSheet = ({
  isVisible,
  title,
  description,
  options,
  value,
  isSaving,
  onSelect,
  onClose,
}: ChoiceSheetProps) => (
  <BottomSheet
    isVisible={isVisible}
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

            {!!option.description && (
              <OptionCard.Description>
                {option.description}
              </OptionCard.Description>
            )}
          </OptionCard.Texts>
        </OptionCard.Root>
      ))}
    </View>

    <Button
      label={PRECISION_COPY.unknown}
      variant="ghost"
      isLoading={isSaving}
      isDisabled={isSaving}
      onPress={() => onSelect(null)}
      isFullWidth
    />
  </BottomSheet>
)

const styles = StyleSheet.create({
  options: {
    gap: spacing[2],
  },
})
