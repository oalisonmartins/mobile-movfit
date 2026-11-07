import { Plus } from "lucide-react-native"
import { Pressable, View } from "react-native"
import { Text } from "@/components/common/Text"
import { useTheme } from "@/contexts/theme"
import { styles } from "./styles"

type Props = {
  exerciseName: string
  onPress: () => void
}

export const AddSetButton = ({ exerciseName, onPress }: Props) => {
  const { colors, radii, spacing, sizes } = useTheme()

  return (
    <View style={[styles.row, { gap: spacing[2] }]}>
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={`Adicionar série em ${exerciseName}`}
        style={({ pressed }) => [
          styles.row,
          styles.flex,
          {
            gap: spacing[2],
            minHeight: sizes.minTouch,
            paddingHorizontal: spacing[2],
            borderRadius: radii.control,
            backgroundColor: pressed ? colors.panel.link.pressed : "transparent",
          },
        ]}
      >
        <View style={[styles.code, styles.centered]}>
          <Plus size={sizes.icon.sm} color={colors.addButton.text} strokeWidth={2.4} />
        </View>
        <Text variant="label" color={colors.addButton.text}>
          Adicionar série
        </Text>
      </Pressable>
      <View style={styles.action} />
    </View>
  )
}
