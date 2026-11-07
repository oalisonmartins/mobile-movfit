import { Info, TrendingUp } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"

type Props = {
  message: string
  hasProgress: boolean
}

export const MeasurementInsight = ({ message, hasProgress }: Props) => {
  const {
    theme: { colors, sizes, spacing },
  } = useUnistyles()
  const Icon = hasProgress ? TrendingUp : Info

  return (
    <View accessible style={[styles.container, { gap: spacing[2] }]}>
      <Icon
        size={sizes.icon.sm}
        color={hasProgress ? colors.tones.success.ink : colors.text.muted}
        strokeWidth={2.4}
        style={styles.icon}
      />
      <Text variant="sm" tone="secondary" style={styles.message}>
        {message}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  icon: {
    marginTop: 1,
  },
  message: {
    flex: 1,
  },
})
