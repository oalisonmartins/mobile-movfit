import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { useShareCard } from "@/presentation/hooks/components/use-share-card"
import { Text } from "@/shared/components/text"

interface StatsProps {
  minutes: string
  sets: string
  volume: string
  records: number
}

export function Stats({ minutes, sets, volume, records }: StatsProps) {
  const {
    theme: { spacing },
  } = useUnistyles()
  const { tokens, textStyle } = useShareCard()

  const items = [
    { value: minutes, label: "minutos", flex: 1 },
    { value: sets, label: "séries", flex: 1 },
    { value: volume, label: "volume", flex: 1.3 },
  ]

  return (
    <View
      style={[
        styles.container,
        {
          gap: spacing[1.5],
          paddingTop: spacing[3],
          borderTopColor: tokens.divider,
        },
      ]}
    >
      {items.map(item => {
        return (
          <View key={item.label} style={{ flex: item.flex }}>
            <Text
              variant="sectionTitle"
              color={tokens.title}
              style={[styles.value, textStyle]}
            >
              {item.value}
            </Text>

            <Text variant="caption" color={tokens.muted} style={textStyle}>
              {item.label}
            </Text>
          </View>
        )
      })}

      <View style={styles.records}>
        <Text
          variant="sectionTitle"
          color={tokens.accent}
          style={[styles.value, textStyle]}
        >
          {records}
        </Text>

        <Text variant="caption" color={tokens.muted} style={textStyle}>
          {records === 1 ? "recorde" : "recordes"}
        </Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    borderTopWidth: 1,
  },
  value: {
    fontVariant: ["tabular-nums"],
  },
  records: {
    flex: 1,
    alignItems: "flex-end",
  },
})
