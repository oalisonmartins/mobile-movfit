import { Pencil, Play, RotateCcw, Trophy } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { MuscleRadar } from "@/presentation/components/charts/muscle-radar"
import { GoalNotice } from "@/presentation/components/screens/workout/goal-notice"
import { DayTitle } from "@/presentation/components/screens/workout-day/day-title"
import { ExerciseList } from "@/presentation/components/screens/workout-day/exercise-list"
import { WORKOUT_DAY_COPY } from "@/presentation/copies/screens/workout-day"
import type { UseWorkoutDayReturn } from "@/presentation/hooks/screens/workout/use-workout-day"
import { Button, IconButton } from "@/shared/components/button"
import { ErrorState, ScreenSkeleton } from "@/shared/components/feedback"
import { BackHeader, Screen, StickyFooter } from "@/shared/components/layout"
import { radii, sizes, spacing } from "@/shared/theme"

const RADAR_SIZE = 300

interface WorkoutDayScreenProps extends UseWorkoutDayReturn {}

export function WorkoutDayScreen({
  isPending,
  errorMessage,
  refresh,
  onBack,
  onEdit,
  title,
  radar,
  goalsNotice,
  exercises,
  footer,
}: WorkoutDayScreenProps) {
  const {
    theme: { colors },
  } = useUnistyles()

  function renderContent() {
    if (isPending) {
      return <ScreenSkeleton cards={3} />
    }
    if (errorMessage) {
      return <ErrorState message={errorMessage} onRetry={refresh} />
    }

    return (
      <>
        <DayTitle {...title} />
        {radar ? (
          <View
            accessible
            accessibilityRole="image"
            accessibilityLabel={radar.accessibilityLabel}
            style={[styles.radar, { backgroundColor: colors.surface.card }]}
          >
            <MuscleRadar axes={radar.axes} size={RADAR_SIZE} />
          </View>
        ) : null}
        {goalsNotice ? (
          <GoalNotice
            icon={Trophy}
            tone="reached"
            title={goalsNotice.title}
            description={goalsNotice.description}
          />
        ) : null}
        <ExerciseList.Root>
          {exercises.map(({ key, ...exercise }) => {
            return <ExerciseList.Row key={key} {...exercise} />
          })}
        </ExerciseList.Root>
      </>
    )
  }

  return (
    <View style={styles.container}>
      <Screen
        hasDock={false}
        contentStyle={styles.content}
        header={
          <BackHeader
            title=""
            onBack={onBack}
            backLabel={WORKOUT_DAY_COPY.back}
            right={
              onEdit ? (
                <IconButton
                  icon={Pencil}
                  tone="ghost"
                  iconSize={sizes.icon.lg}
                  iconColor={colors.text.secondary}
                  accessibilityLabel={WORKOUT_DAY_COPY.edit}
                  onPress={onEdit}
                />
              ) : undefined
            }
          />
        }
        footer={
          footer && !isPending && !errorMessage ? (
            <StickyFooter>
              <Button
                label={footer.label}
                icon={footer.isResume ? RotateCcw : Play}
                size="lg"
                style={styles.footerButton}
                onPress={footer.onPress}
              />
            </StickyFooter>
          ) : undefined
        }
      >
        {renderContent()}
      </Screen>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    gap: spacing[3.5],
  },
  radar: {
    alignItems: "center",
    borderRadius: radii["3xl"],
    paddingTop: spacing[3],
    paddingBottom: spacing[1],
    paddingHorizontal: spacing[2],
  },
  footerButton: {
    flex: 1,
  },
})
