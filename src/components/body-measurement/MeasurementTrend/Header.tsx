import { StyleSheet, View } from "react-native"
import { Delta } from "@/components/Delta"
import { Text } from "@/components/Text"
import type { ToneName } from "@/constants/theme"
import { useTheme } from "@/contexts/theme"
import { useMeasurementTrend } from "./context"

const DOT_SIZE = 10

interface HeaderProps {
  getTone: (difference: number) => ToneName
}

export const Header = ({ getTone }: HeaderProps) => {
  const { radii, spacing } = useTheme()
  const { label, color, values, emphasizedIndex } = useMeasurementTrend()

  const difference = Number((values[emphasizedIndex] - values[0]).toFixed(1))
  const isStartingPoint = emphasizedIndex === 0

  return (
    <View style={[styles.container, { gap: spacing[3] }]}>
      <View style={[styles.dot, { backgroundColor: color, borderRadius: radii.full }]} />
      <Text variant="bodyStrong" numberOfLines={1} style={styles.label}>
        {label}
      </Text>
      {isStartingPoint ? (
        <Text variant="caption" tone="muted">
          {values.length > 1 ? "Ponto de partida" : "1 medição"}
        </Text>
      ) : (
        <Delta value={difference} unit="cm" tone={getTone(difference)} />
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
  },
  dot: {
    width: DOT_SIZE,
    height: DOT_SIZE,
  },
  label: {
    flex: 1,
  },
})
