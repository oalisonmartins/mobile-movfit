import { ListOrdered } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { IconButton } from "@/components/Button"
import { BackHeader } from "@/components/Layout"
import { Text } from "@/components/Text"
import { useTheme } from "@/contexts/theme"
import { useElapsedSeconds } from "@/hooks/use-elapsed-seconds"
import { formatTimerFromSeconds } from "@/utils/dates/format-timer-from-seconds"
import { useWorkoutSession } from "./context"

interface HeaderProps {
  onBack: () => void
}

export const Header = ({ onBack }: HeaderProps) => {
  const { spacing } = useTheme()
  const { session, openExerciseList } = useWorkoutSession()
  const elapsedSeconds = useElapsedSeconds(session.startedAt)

  return (
    <BackHeader
      title={session.name}
      onBack={onBack}
      right={
        <View style={[styles.right, { gap: spacing[2] }]}>
          <Text
            variant="label"
            tone="muted"
            accessibilityLabel={`Tempo de treino ${formatTimerFromSeconds(elapsedSeconds)}`}
            style={styles.timer}
          >
            {formatTimerFromSeconds(elapsedSeconds)}
          </Text>
          <IconButton icon={ListOrdered} tone="ghost" accessibilityLabel="Ver exercícios" onPress={openExerciseList} />
        </View>
      }
    />
  )
}

const styles = StyleSheet.create({
  right: {
    flexDirection: "row",
    alignItems: "center",
  },
  timer: {
    fontVariant: ["tabular-nums"],
  },
})
