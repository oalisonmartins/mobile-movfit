import { useEffect, useState } from "react"
import { View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { StyleSheet } from "react-native-unistyles"
import {
  ITEM_DONE_INTERVAL,
  ITEMS_DONE_BEFORE_RESPONSE,
} from "@/presentation/constants/onboarding/creating-plan"
import {
  ONBOARDING_CREATING_COPY,
  WORKOUT_WEEK_COPY,
} from "@/presentation/copies/screens/onboarding"
import { BrandHalo } from "@/shared/components/brand-halo"
import { Text } from "@/shared/components/text"
import { getWeekDayLetters } from "@/shared/components/week-day-picker"
import type { WeekDay } from "@/shared/enums/week-day"
import { spacing } from "@/shared/theme"
import { ChecklistItem } from "./checklist-item"
import { ProgressRing } from "./progress-ring"

interface CreatingPlanProps {
  workoutWeekDays: WeekDay[]
}

export function CreatingPlan({ workoutWeekDays }: CreatingPlanProps) {
  const insets = useSafeAreaInsets()
  const [doneCount, setDoneCount] = useState(0)
  const letters = [...getWeekDayLetters(workoutWeekDays).values()]
  const workoutDescription = WORKOUT_WEEK_COPY.describeWorkoutRange(
    letters.length,
    letters[letters.length - 1] ?? "A",
  )

  useEffect(() => {
    if (doneCount >= ITEMS_DONE_BEFORE_RESPONSE) {
      return
    }

    const timeout = setTimeout(() => {
      setDoneCount(current => {
        return current + 1
      })
    }, ITEM_DONE_INTERVAL)

    return () => {
      clearTimeout(timeout)
    }
  }, [doneCount])

  function describeStatus(isDone: boolean) {
    return isDone
      ? ONBOARDING_CREATING_COPY.done
      : ONBOARDING_CREATING_COPY.calculating
  }

  return (
    <View
      style={[
        styles.container,
        { paddingTop: insets.top, paddingBottom: insets.bottom + spacing[10] },
      ]}
    >
      <View style={styles.hero}>
        <BrandHalo />

        <ProgressRing />

        <View accessibilityRole="summary" style={styles.texts}>
          <Text
            variant="pageTitle"
            accessibilityLiveRegion="polite"
            style={styles.center}
          >
            {ONBOARDING_CREATING_COPY.title}
          </Text>

          <Text variant="bodyLg" tone="secondary" style={styles.center}>
            {ONBOARDING_CREATING_COPY.description}
          </Text>
        </View>
      </View>

      <View style={styles.checklist}>
        <ChecklistItem
          title={ONBOARDING_CREATING_COPY.calories}
          description={describeStatus(doneCount >= 1)}
          isDone={doneCount >= 1}
        />

        <ChecklistItem
          title={ONBOARDING_CREATING_COPY.workout}
          description={
            doneCount >= 2
              ? workoutDescription
              : ONBOARDING_CREATING_COPY.calculating
          }
          isDone={doneCount >= 2}
        />

        <ChecklistItem
          title={ONBOARDING_CREATING_COPY.hydration}
          description={ONBOARDING_CREATING_COPY.calculating}
          isDone={false}
        />
      </View>
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    container: {
      flex: 1,
      justifyContent: "space-between",
      backgroundColor: theme.colors.surface.background,
    },
    hero: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      gap: spacing[6],
    },
    texts: {
      gap: spacing[1.5],
      paddingHorizontal: spacing[8],
    },
    center: {
      textAlign: "center",
    },
    checklist: {
      paddingHorizontal: spacing[8],
    },
  }
})
