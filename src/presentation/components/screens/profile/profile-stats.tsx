import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  CARD_RADIUS,
  VALUE_FONT_SIZE,
} from "@/presentation/constants/profile/profile-stats"
import { Stat } from "@/presentation/types/profile"
import { Text } from "@/shared/components/text"
import { fontSize, fonts, spacing } from "@/shared/theme"

interface ProfileStatsProps {
  stats: Stat[]
  accessibilityLabel: string
}

export function ProfileStats({ stats, accessibilityLabel }: ProfileStatsProps) {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <View accessibilityLabel={accessibilityLabel} style={styles.container}>
      {stats.map((stat, index) => {
        return (
          <View
            key={stat.key}
            accessible
            accessibilityLabel={`${stat.value} ${stat.label}`}
            style={[
              styles.stat,
              index > 0 && {
                borderLeftWidth: 1,
                borderLeftColor: colors.progress.track,
              },
            ]}
          >
            <Text style={styles.value}>{stat.value}</Text>
            <Text tone="muted" style={styles.label}>
              {stat.label}
            </Text>
          </View>
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    container: {
      flexDirection: "row",
      paddingVertical: spacing[3.5],
      paddingHorizontal: spacing[1.5],
      borderRadius: CARD_RADIUS,
      backgroundColor: theme.colors.surface.card,
    },
    stat: {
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
  }
})
