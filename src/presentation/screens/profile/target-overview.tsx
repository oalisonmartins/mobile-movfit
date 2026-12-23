import { Dumbbell, Gauge, TrendingUp } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { SuggestionRow } from "@/presentation/components/screens/macro-target/suggestion-row"
import { SuggestionSheet } from "@/presentation/components/screens/macro-target/suggestion-sheet"
import { GoalsSummary } from "@/presentation/components/screens/preferences/goals-summary"
import { CONFIDENCE_LEVEL_TONES } from "@/presentation/constants/precision"
import { MACRO_TARGET_COPY } from "@/presentation/copies/screens/macro-target"
import type { UseTargetOverviewReturn } from "@/presentation/hooks/screens/profile/use-target-overview"
import { ErrorState, ScreenSkeleton } from "@/shared/components/feedback"
import { BackHeader, Screen } from "@/shared/components/layout"
import { SettingsRow } from "@/shared/components/settings/settings-row"
import { SettingsSection } from "@/shared/components/settings/settings-section"
import { SwitchSettingsRow } from "@/shared/components/settings/switch-settings-row"
import { spacing } from "@/shared/theme"

interface TargetOverviewScreenProps extends UseTargetOverviewReturn {}

export function TargetOverviewScreen({
  onBack,
  isLoading,
  errorMessage,
  onRetry,
  hasSuggestion,
  onOpenSuggestion,
  suggestionSheet,
  summary,
  calculation,
  precision,
  dayTargets,
  settings,
}: TargetOverviewScreenProps) {
  function renderContent() {
    if (isLoading) {
      return <ScreenSkeleton cards={3} />
    }
    if (errorMessage) {
      return <ErrorState message={errorMessage} onRetry={onRetry} />
    }

    return (
      <>
        <GoalsSummary {...summary} />
        {hasSuggestion ? <SuggestionRow onPress={onOpenSuggestion} /> : null}
        <SettingsSection
          title={MACRO_TARGET_COPY.dayTargets.title}
          footer={
            dayTargets.length > 0
              ? MACRO_TARGET_COPY.dayTargets.footer
              : undefined
          }
        >
          <SwitchSettingsRow
            isFirst
            icon={Dumbbell}
            tone="brand"
            label={MACRO_TARGET_COPY.settings.workoutDay}
            description={MACRO_TARGET_COPY.settings.workoutDayDescription}
            isEnabled={settings.usesTrainingDayTargets}
            onValueChange={settings.onChangeWorkoutDayTargets}
          />
          {dayTargets.map(item => {
            return (
              <SettingsRow
                key={item.key}
                label={item.label}
                value={item.value}
                isValueStrong
              />
            )
          })}
        </SettingsSection>
        <SettingsSection title={MACRO_TARGET_COPY.precision.title}>
          <SettingsRow
            isFirst
            icon={Gauge}
            iconStyle="tile"
            tone={CONFIDENCE_LEVEL_TONES[precision.level]}
            label={precision.levelLabel}
            description={precision.levelDescription}
          />
          {precision.improve ? (
            <SettingsRow
              label={MACRO_TARGET_COPY.precision.improve}
              description={precision.improve.description}
              onPress={precision.improve.onPress}
            />
          ) : null}
          <SwitchSettingsRow
            icon={TrendingUp}
            tone="brand"
            label={MACRO_TARGET_COPY.settings.suggestions}
            description={MACRO_TARGET_COPY.settings.suggestionsDescription}
            isEnabled={settings.allowsEvolutionSuggestions}
            onValueChange={settings.onChangeEvolutionSuggestions}
          />
        </SettingsSection>
        <SettingsSection title={MACRO_TARGET_COPY.calculation.title}>
          {calculation.map((item, index) => {
            return (
              <SettingsRow
                key={item.key}
                isFirst={index === 0}
                label={item.label}
                description={item.description}
                value={item.value}
              />
            )
          })}
        </SettingsSection>
      </>
    )
  }

  return (
    <View style={styles.container}>
      <Screen
        hasDock={false}
        contentStyle={styles.content}
        onRefresh={onRetry}
        header={
          <BackHeader
            title={MACRO_TARGET_COPY.title}
            onBack={onBack}
            backLabel={MACRO_TARGET_COPY.back}
          />
        }
      >
        {renderContent()}
      </Screen>
      <SuggestionSheet {...suggestionSheet} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingTop: spacing[2],
    gap: spacing[4],
  },
})
