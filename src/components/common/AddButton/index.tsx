import { Plus } from "lucide-react-native"
import { Pressable, StyleSheet } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"

type Props = {
  label: string
  onPress: () => void
}

export const AddButton = ({ label, onPress }: Props) => {
  const {
    theme: { colors, radii, spacing, sizes, motion },
  } = useUnistyles()
  const tone = colors.addButton

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [
        styles.container,
        {
          gap: spacing[2],
          minHeight: sizes.input.height,
          borderRadius: radii.field,
          borderColor: tone.border,
          opacity: pressed ? motion.pressedOpacity : 1,
        },
      ]}
    >
      <Plus size={sizes.icon.sm} color={tone.text} />
      <Text variant="label" color={tone.text}>
        {label}
      </Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
    borderStyle: "dashed",
  },
})
