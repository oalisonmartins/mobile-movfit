import { Check } from "lucide-react-native"
import { Pressable, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { sizes } from "@/constants/theme"
import { Option } from "@/domain/types/option"
import { Text } from "@/presentation/components/shared/text"
import { styles } from "./styles"

interface SelectOptionProps {
  option: Option
  isSelected: boolean
  onPress: () => void
}

export const SelectOption = ({
  option,
  isSelected,
  onPress,
}: SelectOptionProps) => {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityState={{ selected: isSelected }}
      style={[styles.option, { borderBottomColor: colors.surface.divider }]}
    >
      <View style={styles.optionText}>
        <Text variant="bodyStrong" tone={isSelected ? "brand" : "primary"}>
          {option.label}
        </Text>

        {!!option.description && (
          <Text variant="caption" tone="muted">
            {option.description}
          </Text>
        )}
      </View>

      {isSelected && <Check size={sizes.icon.md} color={colors.text.brand} />}
    </Pressable>
  )
}
