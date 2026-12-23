import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { PRECISION_COPY } from "@/presentation/copies/screens/precision"
import { ChoiceSheetOption } from "@/presentation/types/choice-sheet-option"
import { BottomSheet } from "@/shared/components/bottom-sheet"
import { Button } from "@/shared/components/button"
import { OptionCard } from "@/shared/components/option-card"
import { spacing } from "@/shared/theme"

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

export function ChoiceSheet({
  isVisible,
  title,
  description,
  options,
  value,
  isSaving,
  onSelect,
  onClose,
}: ChoiceSheetProps) {
  return (
    <BottomSheet
      isVisible={isVisible}
      onClose={onClose}
      title={title}
      description={description}
    >
      <View accessibilityRole="radiogroup" style={styles.options}>
        {options.map(option => {
          return (
            <OptionCard.Root
              key={option.value}
              layout="row"
              isSelected={value === option.value}
              onPress={() => {
                onSelect(option.value)
              }}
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
          )
        })}
      </View>

      <Button
        label={PRECISION_COPY.unknown}
        variant="ghost"
        isLoading={isSaving}
        isDisabled={isSaving}
        onPress={() => {
          onSelect(null)
        }}
        isFullWidth
      />
    </BottomSheet>
  )
}

const styles = StyleSheet.create({
  options: {
    gap: spacing[2],
  },
})
