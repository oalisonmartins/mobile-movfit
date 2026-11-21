import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Icon } from "@/components/common/Icon"
import { Text } from "@/components/common/Text"
import { fonts, radii, spacing } from "@/constants/theme"

const ROW_MIN_HEIGHT = 60
const CHECK_SIZE = 26
const CHECK_ICON_SIZE = 15
const CHECK_STROKE_WIDTH = 3
const CHECK_BORDER_WIDTH = 1.5

type Props = {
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
}: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()

  const renderMarker = () => {
    if (isInPlan)
      return (
        <Text variant="caption" tone="muted" style={styles.inPlan}>
          {inPlanLabel}
        </Text>
      )
    if (isChecked)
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
