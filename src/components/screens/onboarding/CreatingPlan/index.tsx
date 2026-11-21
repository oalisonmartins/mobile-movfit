import { useEffect, useState } from "react"
import { StyleSheet, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useUnistyles } from "react-native-unistyles"
import { BrandHalo } from "@/components/common/BrandHalo"
import { Text } from "@/components/common/Text"
import { getWeekDayLetters } from "@/components/common/WeekDayPicker"
import { spacing } from "@/constants/theme"
import {
  ONBOARDING_CREATING_COPY,
  TRAINING_WEEK_COPY,
} from "@/copies/screens/onboarding"
import type { WeekDay } from "@/enums/workout"
import { ChecklistItem } from "./ChecklistItem"
import { ProgressRing } from "./ProgressRing"

const ITEM_DONE_INTERVAL = 400
const ITEMS_DONE_BEFORE_RESPONSE = 2

type Props = {
  trainingWeekDays: WeekDay[]
}

export const CreatingPlan = ({ trainingWeekDays }: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const insets = useSafeAreaInsets()
  const [doneCount, setDoneCount] = useState(0)
  const letters = [...getWeekDayLetters(trainingWeekDays).values()]
  const trainingDescription = TRAINING_WEEK_COPY.describeWorkoutRange(
    letters.length,
    letters[letters.length - 1] ?? "A",
  )

  useEffect(() => {
    if (doneCount >= ITEMS_DONE_BEFORE_RESPONSE) return

    const timeout = setTimeout(
      () => setDoneCount(current => current + 1),
      ITEM_DONE_INTERVAL,
    )

    return () => clearTimeout(timeout)
  }, [doneCount])

  const describeStatus = (isDone: boolean) =>
    isDone
      ? ONBOARDING_CREATING_COPY.done
      : ONBOARDING_CREATING_COPY.calculating

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.surface.background,
          paddingTop: insets.top,
          paddingBottom: insets.bottom + spacing[10],
        },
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
          title={ONBOARDING_CREATING_COPY.training}
          description={
            doneCount >= 2
              ? trainingDescription
              : ONBOARDING_CREATING_COPY.calculating
          }
          isDone={doneCount >= 2}
        />
        <ChecklistItem
          title={ONBOARDING_CREATING_COPY.water}
          description={ONBOARDING_CREATING_COPY.calculating}
          isDone={false}
        />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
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
})
