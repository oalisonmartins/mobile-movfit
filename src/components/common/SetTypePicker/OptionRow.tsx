import { Check, Trash2 } from "lucide-react-native"
import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import type { SetTypeOption } from "@/types/set-type"
import { getSetTypeColor } from "@/utils/workouts/sessions/get-set-type-color"

const CODE_WIDTH = 28
const WORKING_SET_CODE = "1"

type Props = {
  option: SetTypeOption
  isSelected: boolean
  onSelect: () => void
  onRemove?: () => void
}

export const SetTypeOptionRow = ({
  option,
  isSelected,
  onSelect,
  onRemove,
}: Props) => {
  const {
    theme: { colors, radii, sizes, spacing },
  } = useUnistyles()
  const toggle = colors.chip.toggle

  return (
    <View style={[styles.container, { gap: spacing[2] }]}>
      <Pressable
        onPress={onSelect}
        accessibilityRole="radio"
        accessibilityState={{ checked: isSelected }}
        accessibilityLabel={`${option.label}. ${option.description}`}
        style={({ pressed }) => [
          styles.option,
          {
            gap: spacing[3],
            minHeight: sizes.minTouch,
            paddingHorizontal: spacing[3],
            borderRadius: radii.control,
            backgroundColor: isSelected
              ? toggle.selectedBackground
              : pressed
                ? colors.panel.link.pressed
                : "transparent",
          },
        ]}
      >
        <Text
          variant="bodyStrong"
          color={getSetTypeColor(colors, option.id)}
          style={styles.code}
        >
          {option.shortLabel || WORKING_SET_CODE}
        </Text>
        <Text
          variant={isSelected ? "bodyStrong" : "body"}
          color={isSelected ? toggle.selectedText : colors.text.primary}
          numberOfLines={1}
          style={styles.label}
        >
          {option.label}
        </Text>
        {isSelected ? (
          <Check
            size={sizes.icon.sm}
            color={toggle.selectedText}
            strokeWidth={2.6}
          />
        ) : null}
      </Pressable>

      {onRemove ? (
        <Pressable
          onPress={onRemove}
          accessibilityRole="button"
          accessibilityLabel={`Excluir tipo ${option.label}`}
          hitSlop={spacing[2]}
          style={styles.remove}
        >
          <Trash2 size={sizes.icon.sm} color={colors.text.muted} />
        </Pressable>
      ) : null}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
  },
  option: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
  },
  code: {
    width: CODE_WIDTH,
    textAlign: "center",
  },
  label: {
    flex: 1,
  },
  remove: {
    width: CODE_WIDTH,
    alignItems: "center",
  },
})
