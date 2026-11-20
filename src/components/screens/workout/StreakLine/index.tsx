import { Flame } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"

type Props = {
  days: number
}

export const StreakLine = ({ days }: Props) => {
  const {
    theme: { colors, sizes, spacing },
  } = useUnistyles()
  const hasStreak = days > 0
  const color = hasStreak ? colors.workout.streak.flame : colors.text.muted

  return (
    <View style={[styles.container, { gap: spacing[1.5] }]}>
      <Flame
        size={sizes.icon.sm}
        color={color}
        fill={hasStreak ? color : "transparent"}
      />
      <Text variant="captionStrong" tone={hasStreak ? "warning" : "muted"}>
        {hasStreak
          ? `${days} ${days === 1 ? "dia" : "dias"} de sequência`
          : "Treine hoje para começar uma sequência"}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
  },
})
