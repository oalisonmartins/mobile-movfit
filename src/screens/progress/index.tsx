import { StyleSheet, View } from "react-native"
import { AreaGlow } from "@/components/common/AreaGlow"
import { ErrorState } from "@/components/common/Feedback"
import { Screen } from "@/components/common/Layout"
import { OfflineBanner } from "@/components/common/OfflineBanner"
import { PageSkeleton } from "@/components/common/PageSkeleton"
import { ProgressHeader } from "@/components/screens/progress/ProgressHeader"
import { ProgressTabs } from "@/components/screens/progress/ProgressTabs"
import { WeightReminderSheet } from "@/components/screens/weight/ReminderSheet"
import { WeightPanel } from "@/components/screens/weight/WeightPanel"
import { spacing } from "@/constants/theme"
import { PROGRESS_COPY } from "@/copies/screens/progress"
import type { ProgressState } from "@/hooks/screens/use-progress"
import { BodyMeasurementScreen } from "@/screens/body-measurements"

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
          withDock
          onRefresh={onRetry}
          refreshing={isRefreshing}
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
