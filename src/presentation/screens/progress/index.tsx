import { StyleSheet, View } from "react-native"
import { spacing } from "@/constants/theme"
import { ProgressHeader } from "@/presentation/components/screens/progress/progress-header"
import { ProgressTabs } from "@/presentation/components/screens/progress/progress-tabs"
import { WeightReminderSheet } from "@/presentation/components/screens/weight/reminder-sheet"
import { WeightPanel } from "@/presentation/components/screens/weight/weight-panel"
import { AreaGlow } from "@/presentation/components/shared/area-glow"
import { ErrorState } from "@/presentation/components/shared/feedback"
import { Screen } from "@/presentation/components/shared/layout"
import { OfflineBanner } from "@/presentation/components/shared/offline-banner"
import { PageSkeleton } from "@/presentation/components/shared/page-skeleton"
import { PROGRESS_COPY } from "@/presentation/copies/screens/progress"
import type { ProgressState } from "@/presentation/hooks/screens/use-progress"
import { BodyMeasurementScreen } from "@/presentation/screens/body-measurements"

type Props = ProgressState

export const ProgressScreen = ({
  view,
  header,
  isPending,
  errorMessage,
  onRetry,
  isRefreshing,
  summary,
  chart,
  register,
  reminderSheet,
}: Props) => {
  const tabs = (
    <ProgressTabs {...view} accessibilityLabel={PROGRESS_COPY.tabsLabel} />
  )

  const top = (
    <>
      <ProgressHeader {...header} />
      <OfflineBanner />
      {tabs}
    </>
  )

  const renderContent = () => {
    if (isPending)
      return (
        <PageSkeleton.Root accessibilityLabel={PROGRESS_COPY.loading}>
          <PageSkeleton.Label width={120} />
          <PageSkeleton.Chart />
          <PageSkeleton.Action />
        </PageSkeleton.Root>
      )
    if (errorMessage)
      return <ErrorState message={errorMessage} onRetry={onRetry} />

    return (
      <>
        <WeightPanel.Summary {...summary} />
        <WeightPanel.Chart {...chart} />
        <WeightPanel.Register {...register} />
      </>
    )
  }

  return (
    <View style={styles.container}>
      {view.value === "measurements" ? (
        <BodyMeasurementScreen header={top} />
      ) : (
        <Screen
          hasDock
          onRefresh={onRetry}
          isRefreshing={isRefreshing}
          contentStyle={styles.content}
        >
          {top}
          {renderContent()}
        </Screen>
      )}
      <AreaGlow area="progress" />
      <WeightReminderSheet.Root {...reminderSheet}>
        <WeightReminderSheet.Header />
        <WeightReminderSheet.DayPicker />
        <WeightReminderSheet.Schedule />
        <WeightReminderSheet.SubmitButton />
      </WeightReminderSheet.Root>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingTop: spacing[3],
    gap: spacing[4],
  },
})
