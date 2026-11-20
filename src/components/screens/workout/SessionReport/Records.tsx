import { Trophy } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Panel } from "@/components/common/Panel"
import { Text } from "@/components/common/Text"
import { useUnitSystem } from "@/hooks/use-unit-system"
import { detectSessionRecords } from "@/utils/workouts/sessions/detect-session-records"
import { useSessionReport } from "./context"

const ICON_BOX_SIZE = 36

export const Records = () => {
  const {
    theme: { colors, radii, sizes, spacing },
  } = useUnistyles()
  const { session, sessions, setTypeOptions } = useSessionReport()
  const { unitSystem } = useUnitSystem()
  const records = detectSessionRecords({
    session,
    sessions,
    setTypeOptions,
    unitSystem,
  })

  if (records.length === 0) return null

  return (
    <Panel.Root>
      <Panel.Header title="Recordes" />
      <View style={{ gap: spacing[2.5] }}>
        {records.map(record => (
          <View
            key={record.exerciseName}
            accessible
            accessibilityLabel={`Recorde em ${record.exerciseName}: ${record.current}, ${record.previous}`}
            style={[styles.row, { gap: spacing[3] }]}
          >
            <View
              style={[
                styles.iconBox,
                {
                  borderRadius: radii.lg,
                  backgroundColor: colors.workout.record.background,
                },
              ]}
            >
              <Trophy size={sizes.icon.md} color={colors.workout.record.icon} />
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
        ))}
      </View>
    </Panel.Root>
  )
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconBox: {
    width: ICON_BOX_SIZE,
    height: ICON_BOX_SIZE,
    alignItems: "center",
    justifyContent: "center",
  },
  texts: {
    flex: 1,
  },
})
