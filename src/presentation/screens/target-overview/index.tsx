import { Dumbbell, Gauge, TrendingUp } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { CONFIDENCE_LEVEL_TONES } from "@/constants/precision"
import { spacing } from "@/constants/theme"
import { SuggestionRow } from "@/presentation/components/screens/macro-target/suggestion-row"
import { SuggestionSheet } from "@/presentation/components/screens/macro-target/suggestion-sheet"
import { GoalsSummary } from "@/presentation/components/screens/preferences/goals-summary"
import {
  ErrorState,
  ScreenSkeleton,
} from "@/presentation/components/shared/feedback"
import { BackHeader, Screen } from "@/presentation/components/shared/layout"
import { Settings } from "@/presentation/components/shared/settings"
import { MACRO_TARGET_COPY } from "@/presentation/copies/screens/macro-target"
import type { TargetOverviewState } from "@/presentation/hooks/screens/use-target-overview"

type Props = TargetOverviewState

export const TargetOverviewScreen = ({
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
}: Props) => {
  const renderContent = () => {
    if (isLoading) return <ScreenSkeleton cards={3} />
    if (errorMessage)
      return <ErrorState message={errorMessage} onRetry={onRetry} />

    return (
      <>
        <GoalsSummary {...summary} />
        {hasSuggestion ? <SuggestionRow onPress={onOpenSuggestion} /> : null}
        <Settings.Section
          title={MACRO_TARGET_COPY.dayTargets.title}
          footer={
            dayTargets.length > 0
              ? MACRO_TARGET_COPY.dayTargets.footer
              : undefined
          }
        >
          <Settings.SwitchRow
            isFirst
            icon={Dumbbell}
            tone="brand"
            label={MACRO_TARGET_COPY.settings.workoutDay}
            description={MACRO_TARGET_COPY.settings.workoutDayDescription}
            isEnabled={settings.usesTrainingDayTargets}
            onValueChange={settings.onChangeWorkoutDayTargets}
          />
          {dayTargets.map(item => (
            <Settings.Row
              key={item.key}
              label={item.label}
              value={item.value}
              isValueStrong
            />
          ))}
        </Settings.Section>
        <Settings.Section title={MACRO_TARGET_COPY.precision.title}>
          <Settings.Row
            isFirst
            icon={Gauge}
            iconStyle="tile"
            tone={CONFIDENCE_LEVEL_TONES[precision.level]}
            label={precision.levelLabel}
            description={precision.levelDescription}
          />
          {precision.improve ? (
            <Settings.Row
              label={MACRO_TARGET_COPY.precision.improve}
              description={precision.improve.description}
              onPress={precision.improve.onPress}
            />
          ) : null}
          <Settings.SwitchRow
            icon={TrendingUp}
            tone="brand"
            label={MACRO_TARGET_COPY.settings.suggestions}
            description={MACRO_TARGET_COPY.settings.suggestionsDescription}
            isEnabled={settings.allowsEvolutionSuggestions}
            onValueChange={settings.onChangeEvolutionSuggestions}
          />
        </Settings.Section>
        <Settings.Section title={MACRO_TARGET_COPY.calculation.title}>
          {calculation.map((item, index) => (
            <Settings.Row
              key={item.key}
              isFirst={index === 0}
              label={item.label}
              description={item.description}
              value={item.value}
            />
          ))}
        </Settings.Section>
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
