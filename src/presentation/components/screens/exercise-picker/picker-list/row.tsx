import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  CHECK_BORDER_WIDTH,
  CHECK_ICON_SIZE,
  CHECK_SIZE,
  CHECK_STROKE_WIDTH,
  ROW_MIN_HEIGHT,
} from "@/constants/exercise-picker/picker-list"
import { fonts, radii, spacing } from "@/constants/theme"
import { Icon } from "@/presentation/components/shared/icon"
import { Text } from "@/presentation/components/shared/text"

interface RowProps {
  name: string
  meta: string
  isChecked: boolean
  isInPlan: boolean
  inPlanLabel: string
  isFirst: boolean
  onPress: () => void
}

export const Row = ({
  name,
  meta,
  isChecked,
  isInPlan,
  inPlanLabel,
  isFirst,
  onPress,
}: RowProps) => {
  const {
    theme: { colors },
  } = useUnistyles()

  const renderMarker = () => {
    if (isInPlan) {
      return (
        <Text variant="caption" tone="muted" style={styles.inPlan}>
          {inPlanLabel}
        </Text>
      )
    }
    if (isChecked) {
      return (
        <View
          style={[styles.check, { backgroundColor: colors.tones.brand.dot }]}
        >
          <Icon
            name="check"
            size={CHECK_ICON_SIZE}
            strokeWidth={CHECK_STROKE_WIDTH}
            color={colors.text.onBrand}
          />
        </View>
      )
    }

    return (
      <View
        style={[
          styles.check,
          {
            borderWidth: CHECK_BORDER_WIDTH,
            borderColor: colors.surface.borderStrong,
          },
        ]}
      />
    )
  }

  return (
    <Pressable
      onPress={onPress}
      disabled={isInPlan}
      accessibilityRole="checkbox"
      accessibilityLabel={`${name}, ${meta}${isInPlan ? `, ${inPlanLabel}` : ""}`}
      accessibilityState={{ checked: isChecked, disabled: isInPlan }}
      style={({ pressed }) => [
        styles.row,
        !isFirst && {
          borderTopWidth: 1,
          borderTopColor: colors.surface.divider,
        },
        pressed && { backgroundColor: colors.surface.subtle },
      ]}
    >
      <View style={styles.texts}>
        <Text
          variant="bodyStrong"
          tone={isInPlan ? "muted" : "primary"}
          numberOfLines={2}
        >
          {name}
        </Text>

        <Text variant="caption" tone="muted" numberOfLines={1}>
          {meta}
        </Text>
      </View>

      {renderMarker()}
    </Pressable>
  )
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[3],
    minHeight: ROW_MIN_HEIGHT,
    paddingVertical: spacing[2],
  },
  texts: {
    flex: 1,
  },
  inPlan: {
    fontFamily: fonts.bold,
  },
  check: {
    width: CHECK_SIZE,
    height: CHECK_SIZE,
    borderRadius: radii.full,
    alignItems: "center",
    justifyContent: "center",
  },
})
