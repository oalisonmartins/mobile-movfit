import { Check } from "lucide-react-native"
import { Pressable, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { sizes } from "@/constants/theme"
import { Option } from "../types"
import { styles } from "./styles"

type Props = {
  option: Option
  selected: boolean
  onPress: () => void
}

export const SelectOption = ({ option, selected, onPress }: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      style={[styles.option, { borderBottomColor: colors.surface.divider }]}
    >
      <View style={styles.optionText}>
        <Text variant="bodyStrong" tone={selected ? "brand" : "primary"}>
          {option.label}
        </Text>
        {option.description ? (
          <Text variant="caption" tone="muted">
            {option.description}
          </Text>
        ) : null}
      </View>
      {selected ? (
        <Check size={sizes.icon.md} color={colors.text.brand} />
      ) : null}
    </Pressable>
  )
}
