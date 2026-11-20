import { router } from "expo-router"
import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { RingChart } from "@/components/common/Charts"
import { DrinkWater } from "@/components/common/DrinkWater"
import { Panel } from "@/components/common/Panel"
import { Text } from "@/components/common/Text"
import { DEFAULT_UNIT_SYSTEM } from "@/constants/units"
import { useHydrationProgress } from "@/hooks/queries/hydration/use-hydration-progress"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { toApiDate } from "@/utils/dates/to-api-date"
import { formatNumber } from "@/utils/numbers/format-number"
import { formatPercent } from "@/utils/numbers/format-percent"
import { formatVolume } from "@/utils/units/format-volume"

export const HydrationPanel = () => {
  const {
    theme: { colors },
  } = useUnistyles()

  const today = nowInTimezone()
  const formattedToday = toApiDate(today)

  const { data: water } = useHydrationProgress(formattedToday)

  const unitSystem = water?.unitSystem ?? DEFAULT_UNIT_SYSTEM
  const consumed = water?.totalConsumed.amount ?? 0
  const target = water?.targetConsumption ?? 0
  const remaining = Math.max(target - consumed, 0)
  const waterProgress = water?.totalConsumed.inPercentage ?? 0

  return (
    <Panel.Root>
      <Panel.Header
        title="Hidratação"
        action={
          <Panel.Link
            accessibilityLabel="Ver hidratação"
            onPress={() => router.navigate("/hydration")}
          />
        }
      />

      <View style={styles.container}>
        <RingChart
          progress={waterProgress}
          color={
            target > 0 && remaining === 0
              ? colors.palette.success
              : colors.progress.ring.water
          }
        >
          <Text variant="value">{formatPercent(waterProgress)}</Text>
        </RingChart>

        <View style={styles.goalBox}>
          <Text
            variant="value"
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.85}
          >
            {formatNumber(consumed, 1)}{" "}
            <Text variant="sm" tone="muted">
              / {formatVolume(target, unitSystem)}
            </Text>
          </Text>

          <Text variant="sm" tone={remaining > 0 ? "secondary" : "success"}>
            {remaining > 0
              ? `Faltam ${formatVolume(remaining, unitSystem)}`
              : "Meta do dia batida"}
          </Text>
        </View>
      </View>

      <DrinkWater.Root>
        <DrinkWater.QuickButtons />
      </DrinkWater.Root>
    </Panel.Root>
  )
}

const styles = StyleSheet.create(theme => ({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing[4],
  },
  goalBox: {
    flex: 1,
    gap: theme.spacing[1],
  },
}))
