import { StyleSheet, View } from "react-native"
import { CustomAmountSheet } from "@/components/screens/hydration/custom-amount-sheet"
import { GoalBreakdownSheet } from "@/components/screens/hydration/goal-breakdown-sheet"
import { HydrationBottle } from "@/components/screens/hydration/hydration-bottle"
import { HydrationHeader } from "@/components/screens/hydration/hydration-header"
import { HydrationSettingsSheet } from "@/components/screens/hydration/hydration-settings-sheet"
import { HydrationStatus } from "@/components/screens/hydration/hydration-status"
import { HydrationTimeline } from "@/components/screens/hydration/hydration-timeline"
import { QuickAmounts } from "@/components/screens/hydration/quick-amounts"
import { AreaGlow } from "@/components/shared/area-glow"
import { ErrorState, ScreenSkeleton } from "@/components/shared/feedback"
import { Screen } from "@/components/shared/layout"
import { spacing } from "@/constants/theme"
import type { HydrationState } from "@/hooks/screens/use-hydration"

type Props = HydrationState

export const HydrationScreen = ({
  isPending,
  error,
  isRefreshing,
  refresh,
  onBack,
  onOpenSettings,
  status,
  bottle,
  quickAmounts,
  onOpenCustomAmount,
  timeline,
  customAmountSheet,
  settingsSheet,
  breakdownSheet,
}: Props) => (
  <View style={styles.container}>
    <Screen
      hasDock={false}
      onRefresh={refresh}
      isRefreshing={isRefreshing}
      contentStyle={styles.content}
    >
      <HydrationHeader onBack={onBack} onOpenSettings={onOpenSettings} />

      {isPending ? <ScreenSkeleton cards={3} /> : null}

      {!isPending && error ? (
        <ErrorState message={error.message} onRetry={refresh} />
      ) : null}

      {!isPending && !error ? (
        <>
          <View style={styles.overview}>
            <HydrationBottle {...bottle} />
            <HydrationStatus {...status} />
          </View>

          <QuickAmounts.Root>
            {quickAmounts.map(({ amount, ...quickAmount }) => (
              <QuickAmounts.Amount key={amount} {...quickAmount} />
            ))}
            <QuickAmounts.Other onPress={onOpenCustomAmount} />
          </QuickAmounts.Root>

          <HydrationTimeline.Root>
            {timeline.length === 0 ? <HydrationTimeline.Empty /> : null}
            {timeline.map(({ id, ...entry }, entryIndex) => (
              <HydrationTimeline.Entry
                key={id}
                isFirst={entryIndex === 0}
                {...entry}
              />
            ))}
          </HydrationTimeline.Root>
        </>
      ) : null}
    </Screen>
    <AreaGlow area="hydration" />
    <CustomAmountSheet {...customAmountSheet} />
    <HydrationSettingsSheet {...settingsSheet} />
    <GoalBreakdownSheet {...breakdownSheet} />
  </View>
)

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingHorizontal: spacing[2],
    gap: spacing[5.5],
  },
  overview: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[5.5],
    paddingHorizontal: spacing[4],
    paddingTop: spacing[2],
  },
})
