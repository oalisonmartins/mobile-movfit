import { router } from "expo-router"
import { CheckCircle2, ChevronRight } from "lucide-react-native"
import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { useSetTypeOptions } from "@/hooks/use-set-type-options"
import type { WorkoutSession } from "@/types/workout-session"
import { formatDurationFromSeconds } from "@/utils/dates/format-duration-from-seconds"
import { formatRelativeTime } from "@/utils/dates/format-relative-time"
import { summarizeSession } from "@/utils/workouts/sessions/summarize-session"

type Props = {
  session: WorkoutSession
  isFirst: boolean
}

export const SessionHistoryItem = ({ session, isFirst }: Props) => {
  const {
    theme: { colors, sizes, spacing },
  } = useUnistyles()
  const setTypeOptions = useSetTypeOptions()

  const summary = summarizeSession(session, setTypeOptions)
  const description = `${formatRelativeTime(session.completedAt ?? session.startedAt)} · ${formatDurationFromSeconds(summary.durationInSeconds)} · ${summary.workingSetsCount} séries válidas`

  return (
    <Pressable
      onPress={() =>
        router.navigate({
          pathname: "/workout/session/[id]",
          params: { id: session.id },
        })
      }
      accessibilityRole="button"
      accessibilityLabel={`${session.name}, ${description}. Ver detalhes`}
      style={({ pressed }) => [
        styles.container,
        {
          gap: spacing[3],
          paddingVertical: spacing[3],
          borderTopWidth: isFirst ? 0 : 1,
          borderTopColor: colors.surface.divider,
          opacity: pressed ? 0.7 : 1,
        },
      ]}
    >
      <CheckCircle2 size={sizes.icon.lg} color={colors.palette.success} />
      <View style={styles.texts}>
        <Text variant="bodyStrong">{session.name}</Text>
        <Text variant="caption" tone="muted">
          {description}
        </Text>
      </View>
      <ChevronRight size={sizes.icon.sm} color={colors.text.muted} />
    </Pressable>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
  },
  texts: {
    flex: 1,
  },
})
