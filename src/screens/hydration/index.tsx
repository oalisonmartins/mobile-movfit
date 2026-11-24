import { StyleSheet, View } from "react-native"
import { AreaGlow } from "@/components/common/AreaGlow"
import { ErrorState, ScreenSkeleton } from "@/components/common/Feedback"
import { Screen } from "@/components/common/Layout"
import { CustomAmountSheet } from "@/components/screens/hydration/CustomAmountSheet"
import { GoalBreakdownSheet } from "@/components/screens/hydration/GoalBreakdownSheet"
import { HydrationBottle } from "@/components/screens/hydration/HydrationBottle"
import { HydrationHeader } from "@/components/screens/hydration/HydrationHeader"
import { HydrationSettingsSheet } from "@/components/screens/hydration/HydrationSettingsSheet"
import { HydrationStatus } from "@/components/screens/hydration/HydrationStatus"
import { HydrationTimeline } from "@/components/screens/hydration/HydrationTimeline"
import { QuickAmounts } from "@/components/screens/hydration/QuickAmounts"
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
      withDock={false}
      onRefresh={refresh}
      refreshing={isRefreshing}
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
