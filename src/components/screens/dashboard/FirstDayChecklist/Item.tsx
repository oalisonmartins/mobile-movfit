import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Icon, type IconName } from "@/components/common/Icon"
import { Text } from "@/components/common/Text"
import { type AreaName, radii, spacing } from "@/constants/theme"
import { TODAY_COPY } from "@/copies/screens/today"

const ITEM_MIN_HEIGHT = 62
const MARKER_SIZE = 24
const MARKER_BORDER_WIDTH = 1.5
const CHECK_SIZE = 14
const CHECK_STROKE_WIDTH = 3
const ICON_TILE_SIZE = 36
const ICON_TILE_RADIUS = 12
const ICON_SIZE = 18

type Props = {
  title: string
  description: string
  icon: IconName
  area: AreaName
  isDone: boolean
  isFirst?: boolean
  onPress: () => void
}

export const Item = ({
  title,
  description,
  icon,
  area,
  isDone,
  isFirst = false,
  onPress,
}: Props) => {
  const {
    theme: { colors, motion },
  } = useUnistyles()
  const areaColors = colors.area[area]

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${title}, ${isDone ? TODAY_COPY.firstDay.done : TODAY_COPY.firstDay.pending}. ${description}`}
      style={({ pressed }) => [
        styles.item,
        !isFirst && {
          borderTopWidth: StyleSheet.hairlineWidth * 2,
          borderTopColor: colors.today.agendaDivider,
        },
        { opacity: pressed ? motion.pressedOpacity : 1 },
      ]}
    >
      <View
        style={[
          styles.marker,
          isDone
            ? { backgroundColor: colors.today.doneBackground }
            : {
                borderWidth: MARKER_BORDER_WIDTH,
                borderColor: colors.choice.border,
              },
        ]}
      >
        {isDone ? (
          <Icon
            name="check"
            size={CHECK_SIZE}
            color={colors.today.doneIcon}
            strokeWidth={CHECK_STROKE_WIDTH}
          />
        ) : null}
      </View>
      <View style={styles.texts}>
        <Text
          variant="bodyStrong"
          tone={isDone ? "muted" : "primary"}
          style={isDone ? styles.doneTitle : undefined}
        >
          {title}
        </Text>
        <Text variant="caption" tone="muted">
          {description}
        </Text>
      </View>
      <View style={[styles.iconTile, { backgroundColor: areaColors.soft }]}>
        <Icon name={icon} size={ICON_SIZE} color={areaColors.accent} />
      </View>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  item: {
    minHeight: ITEM_MIN_HEIGHT,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[3],
  },
  marker: {
    width: MARKER_SIZE,
    height: MARKER_SIZE,
    borderRadius: radii.full,
    alignItems: "center",
    justifyContent: "center",
  },
  texts: {
    flex: 1,
  },
  doneTitle: {
    textDecorationLine: "line-through",
  },
  iconTile: {
    width: ICON_TILE_SIZE,
    height: ICON_TILE_SIZE,
    borderRadius: ICON_TILE_RADIUS,
    alignItems: "center",
    justifyContent: "center",
  },
})
