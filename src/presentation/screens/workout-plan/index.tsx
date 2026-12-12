import { Dumbbell, Moon, Pencil } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { fonts, radii, sizes, spacing } from "@/constants/theme"
import { IdealRangeBars } from "@/presentation/components/screens/workout/ideal-range-bars"
import { PlanWeek } from "@/presentation/components/screens/workout-plan/plan-week"
import { Button, IconButton } from "@/presentation/components/shared/button"
import {
  EmptyState,
  ErrorState,
  ScreenSkeleton,
} from "@/presentation/components/shared/feedback"
import {
  BackHeader,
  Screen,
  StickyFooter,
} from "@/presentation/components/shared/layout"
import { Text } from "@/presentation/components/shared/text"
import { WORKOUT_PLAN_COPY } from "@/presentation/copies/screens/workout-plan"
import type { WorkoutPlanState } from "@/presentation/hooks/screens/use-workout-plan"

const TITLE_FONT_SIZE = 26
const TITLE_LINE_HEIGHT = 30
const TITLE_LETTER_SPACING = -0.6

type Props = WorkoutPlanState

export const WorkoutPlanScreen = ({
  hasPlan,
  isPending,
  errorMessage,
  onCreate,
  refresh,
  onBack,
  onEdit,
  name,
  meta,
  hasWorkoutDays,
  week,
  days,
  muscles,
  footer,
}: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()

  const renderContent = () => {
    if (!hasPlan)
      return (
        <EmptyState
          icon={Dumbbell}
          title={WORKOUT_PLAN_COPY.noPlanTitle}
          description={WORKOUT_PLAN_COPY.noPlanDescription}
          actionLabel={WORKOUT_PLAN_COPY.create}
          onAction={onCreate}
        />
      )
    if (isPending) return <ScreenSkeleton cards={3} />
    if (errorMessage)
      return <ErrorState message={errorMessage} onRetry={refresh} />

    return (
      <>
        <View style={styles.heading}>
          <Text style={styles.title} accessibilityRole="header">
            {name}
          </Text>
          <Text variant="sm" tone="muted">
            {meta}
          </Text>
        </View>
        {hasWorkoutDays ? (
          <>
            <PlanWeek.Root {...week}>
              {days.map(({ key, ...day }) => (
                <PlanWeek.Day key={key} {...day} />
              ))}
            </PlanWeek.Root>
            <View
              style={[styles.muscles, { backgroundColor: colors.surface.card }]}
            >
              <View style={styles.musclesHeading}>
                <Text variant="bodyStrong" accessibilityRole="header">
                  {WORKOUT_PLAN_COPY.musclesTitle}
                </Text>
                <Text variant="sm" tone="secondary">
                  {muscles.summary}
                </Text>
              </View>
              <IdealRangeBars
                rows={muscles.rows}
                rangeLabel={muscles.rangeLabel}
                onRowPress={muscles.onRowPress}
              />
              <Text variant="micro" tone="muted">
                {WORKOUT_PLAN_COPY.musclesHint}
              </Text>
            </View>
          </>
        ) : (
          <EmptyState
            variant="inline"
            icon={Moon}
            title={WORKOUT_PLAN_COPY.noWorkoutDays}
          />
        )}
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
            backLabel={WORKOUT_PLAN_COPY.back}
            right={
              hasPlan && onEdit ? (
                <IconButton
                  icon={Pencil}
                  tone="ghost"
                  iconSize={sizes.icon.lg}
                  iconColor={colors.text.secondary}
                  accessibilityLabel={WORKOUT_PLAN_COPY.edit}
                  onPress={onEdit}
                />
              ) : undefined
            }
          />
        }
        footer={
          footer && !isPending && !errorMessage ? (
            <StickyFooter>
              <View style={styles.footer}>
                <Button
                  label={WORKOUT_PLAN_COPY.use}
                  size="lg"
                  isFullWidth
                  isLoading={footer.isLoading}
                  onPress={footer.onUse}
                />
                <Text variant="caption" tone="muted" style={styles.hint}>
                  {WORKOUT_PLAN_COPY.useHint}
                </Text>
              </View>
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
  heading: {
    gap: spacing[0.5],
    paddingHorizontal: spacing[1],
  },
  title: {
    fontFamily: fonts.extrabold,
    fontSize: TITLE_FONT_SIZE,
    lineHeight: TITLE_LINE_HEIGHT,
    letterSpacing: TITLE_LETTER_SPACING,
  },
  muscles: {
    borderRadius: radii["2xl"],
    paddingTop: spacing[3.5],
    paddingBottom: spacing[3],
    paddingHorizontal: spacing[3.5],
    gap: spacing[1.5],
  },
  musclesHeading: {
    gap: spacing[0.5],
  },
  footer: {
    flex: 1,
    gap: spacing[2],
  },
  hint: {
    textAlign: "center",
  },
})
