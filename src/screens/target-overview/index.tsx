import { Dumbbell, Gauge, TrendingUp } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { ErrorState, ScreenSkeleton } from "@/components/common/Feedback"
import { BackHeader, Screen } from "@/components/common/Layout"
import { Settings } from "@/components/common/Settings"
import { SuggestionRow } from "@/components/screens/macro-target/SuggestionRow"
import { SuggestionSheet } from "@/components/screens/macro-target/SuggestionSheet"
import { GoalsSummary } from "@/components/screens/preferences/GoalsSummary"
import type { ToneName } from "@/constants/theme"
import { spacing } from "@/constants/theme"
import { MACRO_TARGET_COPY } from "@/copies/screens/macro-target"
import type { ConfidenceLevel } from "@/enums/macro-target"
import type { TargetOverviewState } from "@/hooks/useTargetOverview"

const CONFIDENCE_TONES: Record<ConfidenceLevel, ToneName> = {
  LOW: "neutral",
  MEDIUM: "info",
  HIGH: "success",
}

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
        <Settings.Section
          title={MACRO_TARGET_COPY.precision.title}
          footer={precision.footer}
        >
          <Settings.Row
            isFirst
            icon={Gauge}
            iconStyle="tile"
            tone={CONFIDENCE_TONES[precision.level]}
            label={precision.levelLabel}
            description={precision.levelDescription}
          />
          {precision.missing.map(item => (
            <Settings.Row
              key={item.key}
              label={item.label}
              description={MACRO_TARGET_COPY.precision.missingDescription}
              onPress={item.onPress}
            />
          ))}
        </Settings.Section>
        <Settings.Section title={MACRO_TARGET_COPY.settings.title}>
          <Settings.SwitchRow
            isFirst
            icon={TrendingUp}
            tone="brand"
            label={MACRO_TARGET_COPY.settings.suggestions}
            description={MACRO_TARGET_COPY.settings.suggestionsDescription}
            value={settings.allowsEvolutionSuggestions}
            onValueChange={settings.onChangeEvolutionSuggestions}
          />
          <Settings.SwitchRow
            icon={Dumbbell}
            tone="brand"
            label={MACRO_TARGET_COPY.settings.trainingDay}
            description={MACRO_TARGET_COPY.settings.trainingDayDescription}
            value={settings.usesTrainingDayTargets}
            onValueChange={settings.onChangeTrainingDayTargets}
          />
        </Settings.Section>
      </>
    )
  }

  return (
    <View style={styles.container}>
      <Screen
        withDock={false}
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
