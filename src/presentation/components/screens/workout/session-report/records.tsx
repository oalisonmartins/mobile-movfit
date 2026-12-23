import { Trophy } from "lucide-react-native"
import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { detectSessionRecords } from "@/application/helpers/workouts/sessions/detect-session-records"
import { useUnitSystem } from "@/application/hooks/use-unit-system"
import { ICON_BOX_SIZE } from "@/presentation/constants/workout/session-report"
import { useSessionReport } from "@/presentation/hooks/components/use-session-report"
import { Panel } from "@/shared/components/panel"
import { Text } from "@/shared/components/text"
import { radii } from "@/shared/theme"

export function Records() {
  const {
    theme: { colors, sizes, spacing },
  } = useUnistyles()
  const { session, sessions, setTypeOptions } = useSessionReport()
  const { unitSystem } = useUnitSystem()
  const records = detectSessionRecords({
    session,
    sessions,
    setTypeOptions,
    unitSystem,
  })

  if (records.length === 0) {
    return null
  }

  return (
    <Panel.Root>
      <Panel.Header title="Recordes" />

      <View style={{ gap: spacing[2.5] }}>
        {records.map(record => {
          return (
            <View
              key={record.exerciseName}
              accessible
              accessibilityLabel={`Recorde em ${record.exerciseName}: ${record.current}, ${record.previous}`}
              style={[styles.row, { gap: spacing[3] }]}
            >
              <View style={styles.iconBox}>
                <Trophy
                  size={sizes.icon.md}
                  color={colors.workout.record.icon}
                />
              </View>

              <View style={styles.texts}>
                <Text variant="bodyStrong">{record.exerciseName}</Text>

                <Text
                  variant="caption"
                  tone="muted"
                  style={{ fontVariant: ["tabular-nums"] }}
                >
                  {record.current} · {record.previous}
                </Text>
              </View>
            </View>
          )
        })}
      </View>
    </Panel.Root>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    row: {
      flexDirection: "row",
      alignItems: "center",
    },
    iconBox: {
      width: ICON_BOX_SIZE,
      height: ICON_BOX_SIZE,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: theme.colors.workout.record.background,
      borderRadius: radii.lg,
    },
    texts: {
      flex: 1,
    },
  }
})
