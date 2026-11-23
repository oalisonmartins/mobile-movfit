import { Footprints, HeartPulse, Sun } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { ErrorState, ScreenSkeleton } from "@/components/common/Feedback"
import { BackHeader, Screen } from "@/components/common/Layout"
import { Settings } from "@/components/common/Settings"
import { Text } from "@/components/common/Text"
import { ChoiceSheet } from "@/components/screens/precision/ChoiceSheet"
import { ValueSheet } from "@/components/screens/precision/ValueSheet"
import { spacing } from "@/constants/theme"
import { CLIMATE_COPY } from "@/copies/screens/climate"
import { PRECISION_COPY } from "@/copies/screens/precision"
import { STEPS_COPY } from "@/copies/screens/steps"
import type { PrecisionState } from "@/hooks/usePrecision"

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
  bodyRows,
  trainingRows,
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
        <Text variant="body" tone="secondary" style={styles.intro}>
          {PRECISION_COPY.intro}
        </Text>
        <Settings.Section title={PRECISION_COPY.sections.body}>
          {renderRows(bodyRows)}
        </Settings.Section>
        <Settings.Section title={PRECISION_COPY.sections.training}>
          {renderRows(trainingRows)}
        </Settings.Section>
        <Settings.Section title={PRECISION_COPY.sections.device}>
          {steps.isSupported ? (
            <Settings.SwitchRow
              isFirst
              icon={Footprints}
              tone="success"
              label={STEPS_COPY.label}
              description={steps.description}
              value={steps.isEnabled}
              onValueChange={steps.onChange}
            />
          ) : null}
          <Settings.SwitchRow
            isFirst={!steps.isSupported}
            icon={Sun}
            tone="warning"
            label={CLIMATE_COPY.label}
            description={CLIMATE_COPY.description}
            value={climate.isEnabled}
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
        withDock={false}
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
  intro: {
    paddingHorizontal: spacing[1],
  },
})
