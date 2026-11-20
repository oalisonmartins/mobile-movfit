import { Timer } from "lucide-react-native"
import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { ProgressTrack } from "@/components/common/Progress"
import { Text } from "@/components/common/Text"
import { useRestCountdown } from "@/hooks/use-rest-countdown"
import { useWorkoutSessionStore } from "@/stores/workout"
import { formatTimerFromSeconds } from "@/utils/dates/format-timer-from-seconds"

const EXTRA_REST_IN_SECONDS = 15

export const RestBar = () => {
  const {
    theme: { colors, radii, sizes, spacing, motion },
  } = useUnistyles()
  const countdown = useRestCountdown()
  const extendRest = useWorkoutSessionStore(state => state.extendRest)
  const finishRest = useWorkoutSessionStore(state => state.finishRest)

  if (!countdown) return null

  const restPanel = colors.workout.run.restPanel
  const buttonStyle = {
    height: sizes.button.sm,
    paddingHorizontal: spacing[3],
    borderRadius: radii.control,
    borderWidth: 1,
    borderColor: restPanel.ghostBorder,
    backgroundColor: restPanel.ghostBackground,
  }

  return (
    <View
      style={[
        styles.container,
        {
          gap: spacing[2],
          padding: spacing[3],
          borderRadius: radii.card,
          backgroundColor: restPanel.background,
        },
      ]}
    >
      <View style={[styles.row, { gap: spacing[2] }]}>
        <Timer size={sizes.icon.md} color={restPanel.text} />
        <View style={styles.texts}>
          <Text variant="micro" color={restPanel.text}>
            Descanso
          </Text>
          <Text
            variant="sectionTitle"
            color={restPanel.title}
            accessibilityLiveRegion="polite"
            accessibilityLabel={`Descanso, faltam ${countdown.remainingSeconds} segundos`}
            style={styles.timer}
          >
            {formatTimerFromSeconds(countdown.remainingSeconds)}
          </Text>
        </View>
        <Pressable
          onPress={() => extendRest(EXTRA_REST_IN_SECONDS)}
          accessibilityRole="button"
          accessibilityLabel={`Adicionar ${EXTRA_REST_IN_SECONDS} segundos`}
          style={({ pressed }) => [
            styles.button,
            buttonStyle,
            { opacity: pressed ? motion.pressedOpacity : 1 },
          ]}
        >
          <Text variant="label" color={restPanel.title}>
            +{EXTRA_REST_IN_SECONDS}s
          </Text>
        </Pressable>
        <Pressable
          onPress={finishRest}
          accessibilityRole="button"
          accessibilityLabel="Pular descanso"
          style={({ pressed }) => [
            styles.button,
            buttonStyle,
            { opacity: pressed ? motion.pressedOpacity : 1 },
          ]}
        >
          <Text variant="label" color={restPanel.title}>
            Pular
          </Text>
        </Pressable>
      </View>
      <ProgressTrack
        value={countdown.progress}
        color={colors.progress.restTimer.fill}
        height={sizes.progress.heightSm}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    overflow: "hidden",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  texts: {
    flex: 1,
  },
  timer: {
    fontVariant: ["tabular-nums"],
  },
  button: {
    alignItems: "center",
    justifyContent: "center",
  },
})
