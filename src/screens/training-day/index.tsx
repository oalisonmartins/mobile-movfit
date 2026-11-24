import { Pencil, Play, RotateCcw, Trophy } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Button, IconButton } from "@/components/common/Button"
import { MuscleRadar } from "@/components/common/Charts"
import { ErrorState, ScreenSkeleton } from "@/components/common/Feedback"
import { BackHeader, Screen, StickyFooter } from "@/components/common/Layout"
import { DayTitle } from "@/components/screens/training-day/DayTitle"
import { ExerciseList } from "@/components/screens/training-day/ExerciseList"
import { GoalNotice } from "@/components/screens/workout/GoalNotice"
import { radii, sizes, spacing } from "@/constants/theme"
import { TRAINING_DAY_COPY } from "@/copies/screens/training-day"
import type { TrainingDayState } from "@/hooks/screens/use-training-day"

const RADAR_SIZE = 300

type Props = TrainingDayState

export const TrainingDayScreen = ({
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
        withDock={false}
        contentStyle={styles.content}
        header={
          <BackHeader
            title=""
            onBack={onBack}
            backLabel={TRAINING_DAY_COPY.back}
            right={
              onEdit ? (
                <IconButton
                  icon={Pencil}
                  tone="ghost"
                  iconSize={sizes.icon.lg}
                  iconColor={colors.text.secondary}
                  accessibilityLabel={TRAINING_DAY_COPY.edit}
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
