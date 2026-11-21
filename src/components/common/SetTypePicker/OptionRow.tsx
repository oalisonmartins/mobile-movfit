import { Trash2 } from "lucide-react-native"
import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { SetTypeBadge } from "@/components/screens/workout/SetTypeBadge"
import { motion, radii, sizes, spacing } from "@/constants/theme"
import type { SetTypeOption } from "@/types/set-type"

const ROW_MIN_HEIGHT = 56
const RADIO_SIZE = 22
const RADIO_BORDER_WIDTH = 2
const RADIO_DOT_SIZE = 10
const WORKING_SET_CODE = "1"

type Props = {
  option: SetTypeOption
  isSelected: boolean
  isFirst: boolean
  onSelect: () => void
  onRemove?: () => void
}

export const SetTypeOptionRow = ({
  option,
  isSelected,
  isFirst,
  onSelect,
  onRemove,
}: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const setType = colors.workout.run.setType

  return (
    <View
      style={[
        styles.container,
        !isFirst && { borderTopWidth: 1, borderTopColor: setType.divider },
      ]}
    >
      <Pressable
        onPress={onSelect}
        accessibilityRole="radio"
        accessibilityState={{ checked: isSelected }}
        accessibilityLabel={`${option.label}. ${option.description}`}
        style={({ pressed }) => [styles.option, pressed && styles.pressed]}
      >
        <SetTypeBadge
          typeId={option.id}
          label={option.shortLabel || WORKING_SET_CODE}
          size="lg"
        />
        <View style={styles.texts}>
          <Text variant="bodyStrong" numberOfLines={1}>
            {option.label}
          </Text>
          <Text variant="caption" tone="muted" numberOfLines={2}>
            {option.description}
          </Text>
        </View>
        <View
          style={[
            styles.radio,
            {
              borderColor: isSelected
                ? setType.radioSelectedBorder
                : setType.radioBorder,
            },
          ]}
        >
          {isSelected ? (
            <View style={[styles.dot, { backgroundColor: setType.radioDot }]} />
          ) : null}
        </View>
      </Pressable>

      {onRemove ? (
        <Pressable
          onPress={onRemove}
          accessibilityRole="button"
          accessibilityLabel={`Excluir tipo ${option.label}`}
          style={({ pressed }) => [styles.remove, pressed && styles.pressed]}
        >
          <Trash2 size={sizes.icon.md} color={colors.text.danger} />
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
    gap: spacing[3],
    minHeight: ROW_MIN_HEIGHT,
    paddingHorizontal: spacing[1.5],
    paddingVertical: spacing[1.5],
  },
  texts: {
    flex: 1,
  },
  radio: {
    width: RADIO_SIZE,
    height: RADIO_SIZE,
    borderRadius: radii.full,
    borderWidth: RADIO_BORDER_WIDTH,
    alignItems: "center",
    justifyContent: "center",
  },
  dot: {
    width: RADIO_DOT_SIZE,
    height: RADIO_DOT_SIZE,
    borderRadius: radii.full,
  },
  remove: {
    width: sizes.button.sm,
    height: sizes.button.sm,
    alignItems: "center",
    justifyContent: "center",
  },
  pressed: {
    opacity: motion.pressedOpacity,
  },
})
