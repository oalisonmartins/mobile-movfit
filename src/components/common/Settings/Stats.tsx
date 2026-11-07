import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"

export interface StatItem {
  label: string
  value: string
  unit: string
  color: string
  isWide?: boolean
}

type Props = {
  items: StatItem[]
}

export const Stats = ({ items }: Props) => {
  const {
    theme: { colors, radii, spacing },
  } = useUnistyles()

  return (
    <View style={[styles.container, { gap: spacing[2] }]}>
      {items.map(item => (
        <View
          key={item.label}
          accessible
          accessibilityLabel={`${item.label}: ${item.value} ${item.unit}`}
          style={[
            item.isWide ? styles.wideItem : styles.item,
            {
              gap: spacing[0.5],
              padding: spacing[3],
              borderRadius: radii.field,
              backgroundColor: colors.surface.subtle,
            },
          ]}
        >
          <View style={[styles.label, { gap: spacing[1.5] }]}>
            <View style={[styles.dot, { backgroundColor: item.color }]} />
            <Text variant="caption" tone="muted" numberOfLines={1}>
              {item.label}
            </Text>
          </View>
          <Text variant="panelTitle" numberOfLines={1}>
            {item.value}
            <Text variant="caption" tone="muted">
              {` ${item.unit}`}
            </Text>
          </Text>
        </View>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  item: {
    flexGrow: 1,
    flexBasis: "45%",
  },
  wideItem: {
    flexBasis: "100%",
  },
  label: {
    flexDirection: "row",
    alignItems: "center",
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
})
