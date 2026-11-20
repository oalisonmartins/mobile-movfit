import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { AppTopbar } from "@/components/common/AppTopbar"
import { Screen } from "@/components/common/Layout"
import { DashboardErrorIndicator } from "@/components/screens/dashboard/ErrorIndicator"
import { HydrationPanel } from "@/components/screens/dashboard/HydrationPanel"
import { MacrosPanel } from "@/components/screens/dashboard/MacrosPanel"
import { DashboardSkeleton } from "@/components/screens/dashboard/Skeleton"
import { TodayWorkout } from "@/components/screens/dashboard/TodayWorkout"
import { WeightStatCard } from "@/components/screens/dashboard/WeightStatCard"
import { WorkoutStatCard } from "@/components/screens/dashboard/WorkoutStatCard"
import { useDashboard } from "@/hooks/use-dashboard"

export const DashboardScreen = () => {
  const { refetchAll, error, isPending, isRefetching } = useDashboard()

  if (isPending) {
    return <DashboardSkeleton />
  }

  if (error) {
    return (
      <DashboardErrorIndicator
        refetchFn={refetchAll}
        errorMessage={error.message}
        isRefetching={isRefetching}
      />
    )
  }

  return (
    <Screen
      header={<AppTopbar showGreeting />}
      onRefresh={refetchAll}
      refreshing={isRefetching}
    >
      <TodayWorkout.Root>
        <TodayWorkout.Header />
        <TodayWorkout.Summary />
        <TodayWorkout.StartButton />
      </TodayWorkout.Root>

      <MacrosPanel />
      <HydrationPanel />

      <View style={styles.statCards}>
        <WeightStatCard />
        <WorkoutStatCard />
      </View>
    </Screen>
  )
}

const styles = StyleSheet.create(theme => ({
  statCards: {
    flexDirection: "row",
    gap: theme.spacing["2.5"],
  },
}))

export default DashboardScreen
