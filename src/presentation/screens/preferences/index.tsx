import { Dumbbell, Gauge, Target, User, Utensils } from "lucide-react-native"
import { StyleSheet } from "react-native"
import { spacing } from "@/constants/theme"
import { GoalsSummary } from "@/presentation/components/screens/preferences/goals-summary"
import {
  ErrorState,
  ScreenSkeleton,
} from "@/presentation/components/shared/feedback"
import { BackHeader, Screen } from "@/presentation/components/shared/layout"
import { Settings } from "@/presentation/components/shared/settings"
import { PREFERENCES_COPY } from "@/presentation/copies/screens/preferences"
import type { PreferencesOverviewState } from "@/presentation/hooks/screens/use-preferences-overview"

type Props = PreferencesOverviewState

export const PreferencesScreen = ({
  onBack,
  isLoading,
  errorMessage,
  onRetry,
  summary,
  rows,
  onOpenSection,
  onOpenWorkout,
  onOpenTarget,
}: Props) => {
  const renderContent = () => {
    if (isLoading) return <ScreenSkeleton cards={2} />
    if (errorMessage)
      return <ErrorState message={errorMessage} onRetry={onRetry} />

    return (
      <>
        <GoalsSummary {...summary} />
        <Settings.Section>
          <Settings.Row
            isFirst
            icon={Gauge}
            iconStyle="tile"
            tone="success"
            label={PREFERENCES_COPY.target.title}
            description={rows.target}
            onPress={onOpenTarget}
          />
        </Settings.Section>
        <Settings.Section>
          <Settings.Row
            isFirst
            icon={Target}
            iconStyle="tile"
            tone="brand"
            label={PREFERENCES_COPY.sections.objective.title}
            description={rows.objective}
            onPress={() => onOpenSection("objective")}
          />
          <Settings.Row
            icon={User}
            iconStyle="tile"
            tone="pink"
            label={PREFERENCES_COPY.sections.body.title}
            description={rows.body}
            onPress={() => onOpenSection("body")}
          />
          <Settings.Row
            icon={Utensils}
            iconStyle="tile"
            tone="success"
            label={PREFERENCES_COPY.sections.diet.title}
            description={rows.diet}
            onPress={() => onOpenSection("diet")}
          />
          <Settings.Row
            icon={Dumbbell}
            iconStyle="tile"
            tone="brand"
            label={PREFERENCES_COPY.sections.workout.title}
            description={rows.workout}
            onPress={onOpenWorkout}
          />
        </Settings.Section>
      </>
    )
  }

  return (
    <Screen
      hasDock={false}
      contentStyle={styles.content}
      onRefresh={onRetry}
      header={
        <BackHeader
          title={PREFERENCES_COPY.title}
          onBack={onBack}
          backLabel={PREFERENCES_COPY.back}
        />
      }
    >
      {renderContent()}
    </Screen>
  )
}

const styles = StyleSheet.create({
  content: {
    paddingTop: spacing[2],
    gap: spacing[4],
  },
})
