import { Check } from "lucide-react-native"
import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { NODE_SIZE, REST_DOT_SIZE } from "@/constants/workout/week-trail"
import type { WeekTrailStatus } from "@/domain/types/workout-volume"
import { Text } from "@/presentation/components/shared/text"

interface NodeProps {
  status: WeekTrailStatus
  letter: string | null
}

export const Node = ({ status, letter }: NodeProps) => {
  const {
    theme: { colors, radii, sizes },
  } = useUnistyles()
  const trail = colors.workout.trail

  if (status === "rest") {
    return (
      <View style={styles.box}>
        <View
          style={{
            width: REST_DOT_SIZE,
            height: REST_DOT_SIZE,
            borderRadius: radii.full,
            backgroundColor: trail.rest,
          }}
        />
      </View>
    )
  }

  if (status === "done") {
    return (
      <View
        style={[
          styles.box,
          { borderRadius: radii.full, backgroundColor: trail.done.background },
        ]}
      >
        <Check size={sizes.icon.sm} color={trail.done.icon} strokeWidth={3} />
      </View>
    )
  }

  const nodeStyles = {
    today: {
      backgroundColor: trail.today.background,
      borderWidth: 2,
      borderColor: trail.today.border,
      borderStyle: "solid",
      color: trail.today.text,
    },
    missed: {
      backgroundColor: colors.surface.card,
      borderWidth: 1.5,
      borderColor: trail.missed.border,
      borderStyle: "dashed",
      color: trail.missed.text,
    },
    pending: {
      backgroundColor: trail.pending.background,
      borderWidth: 1.5,
      borderColor: trail.pending.border,
      borderStyle: "solid",
      color: trail.pending.text,
    },
  } as const
  const { color, ...boxStyle } = nodeStyles[status]

  return (
    <View style={[styles.box, { borderRadius: radii.full }, boxStyle]}>
      <Text variant="panelTitle" color={color}>
        {letter}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  box: {
    width: NODE_SIZE,
    height: NODE_SIZE,
    alignItems: "center",
    justifyContent: "center",
  },
})
