import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { GOAL_CHOICES } from "@/constants/onboarding-choices"
import { spacing } from "@/constants/theme"
import type { Goal } from "@/domain/enums/profile"
import { OptionCard } from "@/presentation/components/shared/option-card"
import {
  ONBOARDING_GOAL_COPY,
  ONBOARDING_GOAL_GROUP_LABEL,
} from "@/presentation/copies/screens/onboarding"

interface GoalStepProps {
  value: Goal | undefined
  onChange: (goal: Goal) => void
}

export const GoalStep = ({ value, onChange }: GoalStepProps) => {
  return (
    <View
      accessibilityRole="radiogroup"
      accessibilityLabel={ONBOARDING_GOAL_GROUP_LABEL}
      style={styles.grid}
    >
      {GOAL_CHOICES.map(choice => {
        const copy = ONBOARDING_GOAL_COPY[choice.goal]

        return (
          <View key={choice.goal} style={styles.cell}>
            <OptionCard.Root
              isSelected={value === choice.goal}
              onPress={() => onChange(choice.goal)}
              accessibilityLabel={`${copy.title}. ${copy.description}`}
            >
              <OptionCard.IconTile name={choice.icon} tone={choice.tone} />

              <OptionCard.Title>{copy.title}</OptionCard.Title>

              <OptionCard.Description>
                {copy.description}
              </OptionCard.Description>
            </OptionCard.Root>
          </View>
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing[2.5],
  },
  cell: {
    flexBasis: "40%",
    flexGrow: 1,
  },
})
