import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { radii, spacing } from "@/constants/theme"
import { Button } from "@/presentation/components/shared/button"
import { Text } from "@/presentation/components/shared/text"
import { TODAY_COPY } from "@/presentation/copies/screens/today"
import { DoneBadge } from "./done-badge"
import { Row } from "./row"

interface TodayAgendaProps {
  agenda: {
    hydration: {
      description: string
      isDone: boolean
      actionLabel: string
      isAdding: boolean
      onAdd: () => void
    }
    workout: {
      title: string
      description: string
      isDone: boolean
      actionLabel: string
      onStart: () => void
    } | null
    weight: {
      description: string
      onPress: () => void
    }
  }
}

export const TodayAgenda = ({ agenda }: TodayAgendaProps) => {
  const { hydration, workout, weight } = agenda

  return (
    <View style={styles.section}>
      <Text variant="label" tone="muted">
        {TODAY_COPY.later}
      </Text>

      <View style={styles.card}>
        <Row
          isFirst
          icon="droplet"
          area="hydration"
          title={TODAY_COPY.agenda.hydration}
          description={hydration.description}
          trailing={
            hydration.isDone ? (
              <DoneBadge />
            ) : (
              <Button
                label={hydration.actionLabel}
                size="sm"
                variant="outline"
                isLoading={hydration.isAdding}
                onPress={hydration.onAdd}
              />
            )
          }
        />

        {!!workout && (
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
        )}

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

const styles = StyleSheet.create(theme => ({
  section: {
    gap: spacing[2.5],
  },
  card: {
    paddingVertical: spacing[1],
    paddingHorizontal: spacing[4],
    borderRadius: radii["2xl"] + spacing[1],
    backgroundColor: theme.colors.surface.card,
  },
}))
