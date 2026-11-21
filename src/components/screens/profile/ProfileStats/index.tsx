import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { fontSize, fonts, spacing } from "@/constants/theme"

const CARD_RADIUS = 22
const VALUE_FONT_SIZE = 20

type Stat = {
  key: string
  value: string
  label: string
}

type Props = {
  items: Stat[]
  accessibilityLabel: string
}

export const ProfileStats = ({ items, accessibilityLabel }: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <View
      accessibilityLabel={accessibilityLabel}
      style={[styles.container, { backgroundColor: colors.surface.card }]}
    >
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

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    paddingVertical: spacing[3.5],
    paddingHorizontal: spacing[1.5],
    borderRadius: CARD_RADIUS,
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
})
