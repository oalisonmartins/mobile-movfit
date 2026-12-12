import { Pencil, Play, RotateCcw, Trophy } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { radii, sizes, spacing } from "@/constants/theme"
import { GoalNotice } from "@/presentation/components/screens/workout/goal-notice"
import { DayTitle } from "@/presentation/components/screens/workout-day/day-title"
import { ExerciseList } from "@/presentation/components/screens/workout-day/exercise-list"
import { Button, IconButton } from "@/presentation/components/shared/button"
import { MuscleRadar } from "@/presentation/components/shared/charts"
import {
  ErrorState,
  ScreenSkeleton,
} from "@/presentation/components/shared/feedback"
import {
  BackHeader,
  Screen,
  StickyFooter,
} from "@/presentation/components/shared/layout"
import { WORKOUT_DAY_COPY } from "@/presentation/copies/screens/workout-day"
import type { WorkoutDayState } from "@/presentation/hooks/screens/use-workout-day"

const RADAR_SIZE = 300

type Props = WorkoutDayState

export const WorkoutDayScreen = ({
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
}: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()

  const renderContent = () => {
    if (isPending) return <ScreenSkeleton cards={3} />
    if (errorMessage)
      return <ErrorState message={errorMessage} onRetry={refresh} />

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
          {exercises.map(({ key, ...exercise }) => (
            <ExerciseList.Row key={key} {...exercise} />
          ))}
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
