import { ListOrdered } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { IconButton } from "@/components/common/Button"
import { BackHeader } from "@/components/common/Layout"
import { Text } from "@/components/common/Text"
import { useElapsedSeconds } from "@/hooks/use-elapsed-seconds"
import { formatTimerFromSeconds } from "@/utils/dates/format-timer-from-seconds"
import { useWorkoutSession } from "./context"

type Props = {
  onBack: () => void
}

export const Header = ({ onBack }: Props) => {
  const {
    theme: { spacing },
  } = useUnistyles()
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
          <IconButton
            icon={ListOrdered}
            tone="ghost"
            accessibilityLabel="Ver exercícios"
            onPress={openExerciseList}
          />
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
