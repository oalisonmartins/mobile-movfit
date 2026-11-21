import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Icon, type IconName } from "@/components/common/Icon"
import { Text } from "@/components/common/Text"
import { type AreaName, fonts, radii, sizes, spacing } from "@/constants/theme"

const TILE_SIZE = 44
const TILE_RADIUS = 14
const ACTION_MIN_HEIGHT = 112

type Props = {
  icon: IconName
  area: AreaName
  label: string
  description: string
  onPress: () => void
}

export const Action = ({ icon, area, label, description, onPress }: Props) => {
  const {
    theme: { colors, motion },
  } = useUnistyles()
  const areaColors = colors.area[area]

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${label}, ${description}`}
      style={({ pressed }) => [
        styles.action,
        {
          backgroundColor: colors.surface.background,
          opacity: pressed ? motion.pressedOpacity : 1,
        },
      ]}
    >
      <View style={[styles.tile, { backgroundColor: areaColors.soft }]}>
        <Icon name={icon} size={sizes.icon.lg} color={areaColors.accent} />
      </View>
      <View style={styles.texts}>
        <Text variant="bodyLg" style={styles.label}>
          {label}
        </Text>
        <Text variant="caption" tone="muted">
          {description}
        </Text>
      </View>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  action: {
    flex: 1,
    minHeight: ACTION_MIN_HEIGHT,
    padding: spacing[4],
    gap: spacing[3.5],
    borderRadius: radii.card,
  },
  tile: {
    width: TILE_SIZE,
    height: TILE_SIZE,
    borderRadius: TILE_RADIUS,
    alignItems: "center",
    justifyContent: "center",
  },
  texts: {
    gap: spacing[0.5],
  },
  label: {
    fontFamily: fonts.bold,
  },
})
