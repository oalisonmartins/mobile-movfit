import { Footprints, Gauge, HeartPulse, Sun } from "lucide-react-native"
import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { ChoiceSheet } from "@/presentation/components/screens/precision/choice-sheet"
import { ValueSheet } from "@/presentation/components/screens/precision/value-sheet"
import { CONFIDENCE_LEVEL_TONES } from "@/presentation/constants/precision"
import { CLIMATE_COPY } from "@/presentation/copies/screens/climate"
import { PRECISION_COPY } from "@/presentation/copies/screens/precision"
import { STEPS_COPY } from "@/presentation/copies/screens/steps"
import { UsePrecisionReturn } from "@/presentation/hooks/screens/profile/use-precision"
import { PrecisionRow } from "@/presentation/types/precision"
import { ErrorState, ScreenSkeleton } from "@/shared/components/feedback"
import { BackHeader, Screen } from "@/shared/components/layout"
import { SettingsRow } from "@/shared/components/settings/settings-row"
import { SettingsSection } from "@/shared/components/settings/settings-section"
import { SwitchSettingsRow } from "@/shared/components/settings/switch-settings-row"

interface PrecisionScreenProps extends UsePrecisionReturn {}

export function PrecisionScreen({
  onBack,
  isLoading,
  errorMessage,
  onRetry,
  level,
  bodyRows,
  workoutRows,
  hydrationRows,
  climate,
  steps,
  health,
  choiceSheet,
  valueSheet,
}: PrecisionScreenProps) {
  function renderRows(rows: PrecisionRow[]) {
    return rows.map((row, index) => {
      return (
        <SettingsRow
          key={row.key}
          isFirst={index === 0}
          label={row.label}
          description={row.value}
          onPress={row.onPress}
        />
      )
    })
  }

  function renderContent() {
    if (isLoading) {
      return <ScreenSkeleton cards={3} />
    }

    if (errorMessage) {
      return <ErrorState message={errorMessage} onRetry={onRetry} />
    }

    return (
      <>
        <SettingsSection>
          <SettingsRow
            isFirst
            icon={Gauge}
            iconStyle="tile"
            tone={CONFIDENCE_LEVEL_TONES[level.tone]}
            label={level.label}
            description={PRECISION_COPY.intro}
          />
        </SettingsSection>

        {steps.isSupported && (
          <SettingsSection title={PRECISION_COPY.sections.device}>
            <SwitchSettingsRow
              isFirst
              icon={Footprints}
              tone="success"
              label={STEPS_COPY.label}
              description={steps.description}
              isEnabled={steps.isEnabled}
              onValueChange={steps.onChange}
            />
          </SettingsSection>
        )}

        <SettingsSection title={PRECISION_COPY.sections.body}>
          {renderRows(bodyRows)}
        </SettingsSection>

        <SettingsSection title={PRECISION_COPY.sections.workout}>
          {renderRows(workoutRows)}
        </SettingsSection>

        <SettingsSection title={PRECISION_COPY.sections.hydration}>
          {renderRows(hydrationRows)}

          <SwitchSettingsRow
            icon={Sun}
            tone="warning"
            label={CLIMATE_COPY.label}
            description={CLIMATE_COPY.description}
            isEnabled={climate.isEnabled}
            onValueChange={climate.onChange}
          />
        </SettingsSection>

        <SettingsSection
          title={PRECISION_COPY.sections.health}
          footer={PRECISION_COPY.healthFooter}
        >
          <SettingsRow
            isFirst
            icon={HeartPulse}
            iconStyle="tile"
            tone="pink"
            label={PRECISION_COPY.health.label}
            description={health.value}
            onPress={health.onPress}
          />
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
            title={PRECISION_COPY.title}
            onBack={onBack}
            backLabel={PRECISION_COPY.back}
          />
        }
      >
        {renderContent()}
      </Screen>
      <ChoiceSheet {...choiceSheet} />
      <ValueSheet {...valueSheet} />
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    container: {
      flex: 1,
    },
    content: {
      paddingTop: theme.spacing[2],
      gap: theme.spacing[4],
    },
  }
})
