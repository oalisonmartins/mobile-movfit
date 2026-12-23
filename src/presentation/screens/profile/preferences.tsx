import { Dumbbell, Gauge, Target, User, Utensils } from "lucide-react-native"
import { StyleSheet } from "react-native"
import { GoalsSummary } from "@/presentation/components/screens/preferences/goals-summary"
import { PREFERENCES_COPY } from "@/presentation/copies/screens/preferences"
import type { UsePreferencesOverviewReturn } from "@/presentation/hooks/screens/profile/use-preferences-overview"
import { ErrorState, ScreenSkeleton } from "@/shared/components/feedback"
import { BackHeader, Screen } from "@/shared/components/layout"
import { SettingsRow } from "@/shared/components/settings/settings-row"
import { SettingsSection } from "@/shared/components/settings/settings-section"
import { spacing } from "@/shared/theme"

interface PreferencesScreenProps extends UsePreferencesOverviewReturn {}

export function PreferencesScreen({
  onBack,
  isLoading,
  errorMessage,
  onRetry,
  summary,
  rows,
  onOpenSection,
  onOpenWorkout,
  onOpenTarget,
}: PreferencesScreenProps) {
  function renderContent() {
    if (isLoading) {
      return <ScreenSkeleton cards={2} />
    }
    if (errorMessage) {
      return <ErrorState message={errorMessage} onRetry={onRetry} />
    }

    return (
      <>
        <GoalsSummary {...summary} />
        <SettingsSection>
          <SettingsRow
            isFirst
            icon={Gauge}
            iconStyle="tile"
            tone="success"
            label={PREFERENCES_COPY.target.title}
            description={rows.target}
            onPress={onOpenTarget}
          />
        </SettingsSection>
        <SettingsSection>
          <SettingsRow
            isFirst
            icon={Target}
            iconStyle="tile"
            tone="brand"
            label={PREFERENCES_COPY.sections.objective.title}
            description={rows.objective}
            onPress={() => {
              onOpenSection("objective")
            }}
          />
          <SettingsRow
            icon={User}
            iconStyle="tile"
            tone="pink"
            label={PREFERENCES_COPY.sections.body.title}
            description={rows.body}
            onPress={() => {
              onOpenSection("body")
            }}
          />
          <SettingsRow
            icon={Utensils}
            iconStyle="tile"
            tone="success"
            label={PREFERENCES_COPY.sections.diet.title}
            description={rows.diet}
            onPress={() => {
              onOpenSection("diet")
            }}
          />
          <SettingsRow
            icon={Dumbbell}
            iconStyle="tile"
            tone="brand"
            label={PREFERENCES_COPY.sections.workout.title}
            description={rows.workout}
            onPress={onOpenWorkout}
          />
        </SettingsSection>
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
