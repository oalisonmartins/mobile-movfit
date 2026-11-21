import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Button } from "@/components/common/Button"
import { Text } from "@/components/common/Text"
import { radii, spacing } from "@/constants/theme"
import { TODAY_COPY } from "@/copies/screens/today"
import type { TodayState } from "@/hooks/useToday"
import { DoneBadge } from "./DoneBadge"
import { Row } from "./Row"

type Props = {
  agenda: TodayState["agenda"]
}

export const TodayAgenda = ({ agenda }: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const { water, workout, weight } = agenda

  return (
    <View style={styles.section}>
      <Text variant="label" tone="muted">
        {TODAY_COPY.later}
      </Text>
      <View style={[styles.card, { backgroundColor: colors.surface.card }]}>
        <Row
          isFirst
          icon="droplet"
          area="water"
          title={TODAY_COPY.agenda.water}
          description={water.description}
          trailing={
            water.isDone ? (
              <DoneBadge />
            ) : (
              <Button
                label={water.actionLabel}
                size="sm"
                variant="outline"
                loading={water.isAdding}
                onPress={water.onAdd}
              />
            )
          }
        />
        {workout ? (
          <Row
            icon="dumbbell"
            area="workout"
            title={workout.title}
            description={workout.description}
            onPress={workout.onStart}
            trailing={
              workout.isDone ? (
                <DoneBadge />
              ) : (
                <Button
                  label={workout.actionLabel}
                  size="sm"
                  variant="outline"
                  onPress={workout.onStart}
                />
              )
            }
          />
        ) : null}
        <Row
          icon="scale"
          area="progress"
          title={TODAY_COPY.agenda.weight}
          description={weight.description}
          onPress={weight.onPress}
        />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  section: {
    gap: spacing[2.5],
  },
  card: {
    paddingVertical: spacing[1],
    paddingHorizontal: spacing[4],
    borderRadius: radii["2xl"] + spacing[1],
  },
})
