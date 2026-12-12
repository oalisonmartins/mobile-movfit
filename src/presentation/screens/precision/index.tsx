import { Footprints, Gauge, HeartPulse, Sun } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { CONFIDENCE_LEVEL_TONES } from "@/constants/precision"
import { spacing } from "@/constants/theme"
import { ChoiceSheet } from "@/presentation/components/screens/precision/choice-sheet"
import { ValueSheet } from "@/presentation/components/screens/precision/value-sheet"
import {
  ErrorState,
  ScreenSkeleton,
} from "@/presentation/components/shared/feedback"
import { BackHeader, Screen } from "@/presentation/components/shared/layout"
import { Settings } from "@/presentation/components/shared/settings"
import { CLIMATE_COPY } from "@/presentation/copies/screens/climate"
import { PRECISION_COPY } from "@/presentation/copies/screens/precision"
import { STEPS_COPY } from "@/presentation/copies/screens/steps"
import type { PrecisionState } from "@/presentation/hooks/screens/use-precision"

type Props = PrecisionState

type PrecisionRow = {
  key: string
  label: string
  value: string
  onPress: () => void
}

const renderRows = (rows: PrecisionRow[]) =>
  rows.map((row, index) => (
    <Settings.Row
      key={row.key}
      isFirst={index === 0}
      label={row.label}
      description={row.value}
      onPress={row.onPress}
    />
  ))

export const PrecisionScreen = ({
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
}: Props) => {
  const renderContent = () => {
    if (isLoading) return <ScreenSkeleton cards={3} />
    if (errorMessage)
      return <ErrorState message={errorMessage} onRetry={onRetry} />

    return (
      <>
        <Settings.Section>
          <Settings.Row
            isFirst
            icon={Gauge}
            iconStyle="tile"
            tone={CONFIDENCE_LEVEL_TONES[level.tone]}
            label={level.label}
            description={PRECISION_COPY.intro}
          />
        </Settings.Section>
        {steps.isSupported ? (
          <Settings.Section title={PRECISION_COPY.sections.device}>
            <Settings.SwitchRow
              isFirst
              icon={Footprints}
              tone="success"
              label={STEPS_COPY.label}
              description={steps.description}
              isEnabled={steps.isEnabled}
              onValueChange={steps.onChange}
            />
          </Settings.Section>
        ) : null}
        <Settings.Section title={PRECISION_COPY.sections.body}>
          {renderRows(bodyRows)}
        </Settings.Section>
        <Settings.Section title={PRECISION_COPY.sections.workout}>
          {renderRows(workoutRows)}
        </Settings.Section>
        <Settings.Section title={PRECISION_COPY.sections.hydration}>
          {renderRows(hydrationRows)}
          <Settings.SwitchRow
            icon={Sun}
            tone="warning"
            label={CLIMATE_COPY.label}
            description={CLIMATE_COPY.description}
            isEnabled={climate.isEnabled}
            onValueChange={climate.onChange}
          />
        </Settings.Section>
        <Settings.Section
          title={PRECISION_COPY.sections.health}
          footer={PRECISION_COPY.healthFooter}
        >
          <Settings.Row
            isFirst
            icon={HeartPulse}
            iconStyle="tile"
            tone="danger"
            label={PRECISION_COPY.health.label}
            description={health.value}
            onPress={health.onPress}
          />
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingTop: spacing[2],
    gap: spacing[4],
  },
})
