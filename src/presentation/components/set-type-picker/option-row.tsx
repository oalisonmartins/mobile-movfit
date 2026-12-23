import { Trash2 } from "lucide-react-native"
import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { SetTypeBadge } from "@/presentation/components/screens/workout/set-type-badge"
import {
  RADIO_BORDER_WIDTH,
  RADIO_DOT_SIZE,
  RADIO_SIZE,
  ROW_MIN_HEIGHT,
  WORKING_SET_CODE,
} from "@/presentation/constants/set-type-picker"
import { Text } from "@/shared/components/text"
import type { SetTypeOption } from "@/shared/contracts/workout"
import { motion, radii, sizes, spacing } from "@/shared/theme"

interface SetTypeOptionRowProps {
  option: SetTypeOption
  isSelected: boolean
  isFirst: boolean
  onSelect: () => void
  onRemove?: () => void
}

export function SetTypeOptionRow({
  option,
  isSelected,
  isFirst,
  onSelect,
  onRemove,
}: SetTypeOptionRowProps) {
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
        style={({ pressed }) => {
          return [styles.option, pressed && styles.pressed]
        }}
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
          {isSelected && <View style={styles.dot} />}
        </View>
      </Pressable>

      {!!onRemove && (
        <Pressable
          onPress={onRemove}
          accessibilityRole="button"
          accessibilityLabel={`Excluir tipo ${option.label}`}
          style={({ pressed }) => {
            return [styles.remove, pressed && styles.pressed]
          }}
        >
          <Trash2 size={sizes.icon.md} color={colors.text.danger} />
        </Pressable>
      )}
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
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
      backgroundColor: theme.colors.workout.run.setType.radioDot,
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
  }
})
