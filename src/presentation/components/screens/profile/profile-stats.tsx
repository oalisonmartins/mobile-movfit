import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { CARD_RADIUS, VALUE_FONT_SIZE } from "@/constants/profile/profile-stats"
import { fontSize, fonts, spacing } from "@/constants/theme"
import { Text } from "@/presentation/components/shared/text"

type Stat = {
  key: string
  value: string
  label: string
}

interface ProfileStatsProps {
  items: Stat[]
  accessibilityLabel: string
}

export const ProfileStats = ({
  items,
  accessibilityLabel,
}: ProfileStatsProps) => {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <View accessibilityLabel={accessibilityLabel} style={styles.container}>
      {items.map((item, position) => (
        <View
          key={item.key}
          accessible
          accessibilityLabel={`${item.value} ${item.label}`}
          style={[
            styles.item,
            position > 0 && {
              borderLeftWidth: 1,
              borderLeftColor: colors.progress.track,
            },
          ]}
        >
          <Text style={styles.value}>{item.value}</Text>

          <Text tone="muted" style={styles.label}>
            {item.label}
          </Text>
        </View>
      ))}
    </View>
  )
}

const styles = StyleSheet.create(theme => ({
  container: {
    flexDirection: "row",
    paddingVertical: spacing[3.5],
    paddingHorizontal: spacing[1.5],
    borderRadius: CARD_RADIUS,
    backgroundColor: theme.colors.surface.card,
  },
  item: {
    flex: 1,
    alignItems: "center",
    gap: spacing[0.5],
  },
  value: {
    fontFamily: fonts.extrabold,
    fontSize: VALUE_FONT_SIZE,
    fontVariant: ["tabular-nums"],
  },
  label: {
    fontSize: fontSize["2xs"],
    textAlign: "center",
  },
}))
