import { StyleSheet, View } from "react-native"
import { CustomAmountSheet } from "@/presentation/components/screens/hydration/custom-amount-sheet"
import { GoalBreakdownSheet } from "@/presentation/components/screens/hydration/goal-breakdown-sheet"
import { HydrationBottle } from "@/presentation/components/screens/hydration/hydration-bottle"
import { HydrationHeader } from "@/presentation/components/screens/hydration/hydration-header"
import { HydrationSettingsSheet } from "@/presentation/components/screens/hydration/hydration-settings-sheet"
import { HydrationStatus } from "@/presentation/components/screens/hydration/hydration-status"
import { HydrationTimeline } from "@/presentation/components/screens/hydration/hydration-timeline"
import { QuickAmounts } from "@/presentation/components/screens/hydration/quick-amounts"
import type { UseHydrationReturn } from "@/presentation/hooks/screens/hydration/use-hydration"
import { AreaGlow } from "@/shared/components/area-glow"
import { ErrorState, ScreenSkeleton } from "@/shared/components/feedback"
import { Screen } from "@/shared/components/layout"
import { spacing } from "@/shared/theme"

interface HydrationScreenProps extends UseHydrationReturn {}

export function HydrationScreen({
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
  editAmountSheet: { sessionKey, ...editAmountSheet },
  settingsSheet,
  breakdownSheet,
}: HydrationScreenProps) {
  return (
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
              {quickAmounts.map(({ amount, ...quickAmount }) => {
                return <QuickAmounts.Amount key={amount} {...quickAmount} />
              })}
              <QuickAmounts.Other onPress={onOpenCustomAmount} />
            </QuickAmounts.Root>

            <HydrationTimeline.Root>
              {timeline.length === 0 ? <HydrationTimeline.Empty /> : null}
              {timeline.map(({ id, ...entry }, entryIndex) => {
                return (
                  <HydrationTimeline.Entry
                    key={id}
                    isFirst={entryIndex === 0}
                    {...entry}
                  />
                )
              })}
            </HydrationTimeline.Root>
          </>
        ) : null}
      </Screen>
      <AreaGlow area="hydration" />
      <CustomAmountSheet {...customAmountSheet} />
      <CustomAmountSheet key={sessionKey} {...editAmountSheet} />
      <HydrationSettingsSheet {...settingsSheet} />
      <GoalBreakdownSheet {...breakdownSheet} />
    </View>
  )
}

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
