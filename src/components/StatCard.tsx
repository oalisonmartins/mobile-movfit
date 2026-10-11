import { TrendingDown, TrendingUp } from "lucide-react-native"
import { View } from "react-native"

import { useTheme } from "@/theme/ThemeProvider"
import { Sparkline } from "./Progress"
import { Text } from "./Text"

/* StatCard — rótulo, valor, chip de delta e sparkline */
export function StatCard({
  label,
  value,
  unit,
  sub,
  delta,
  deltaDirection = "up",
  spark,
  sparkColor,
}: {
  label: string
  value: string
  unit?: string
  sub?: string
  delta?: string
  deltaDirection?: "up" | "down"
  spark?: number[]
  sparkColor?: string
}) {
  const { colors, shadows, radii, spacing, fonts } = useTheme()
  const s = colors.statCard
  const d = deltaDirection === "up" ? s.deltaUp : s.deltaDown
  const DeltaIcon = deltaDirection === "up" ? TrendingUp : TrendingDown
  return (
    <View
      accessible
      accessibilityLabel={`${label}: ${value}${unit ? ` ${unit}` : ""}${sub ? `, ${sub}` : ""}`}
      style={[
        {
          flex: 1,
          minWidth: "45%",
          backgroundColor: s.background,
          borderRadius: radii.xl,
          borderWidth: 1,
          borderColor: s.border,
          padding: spacing[3.5],
          gap: spacing[1.5],
        },
        shadows.card,
      ]}
    >
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: spacing[1] }}>
        <Text variant="captionStrong" color={s.label} numberOfLines={1} style={{ flexShrink: 1 }}>
          {label}
        </Text>
        {delta ? (
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 2,
              paddingHorizontal: 6,
              paddingVertical: 2,
              borderRadius: radii.xs,
              backgroundColor: d.background,
            }}
          >
            <DeltaIcon size={11} color={d.text} />
            <Text variant="micro" color={d.text} style={{ fontFamily: fonts.extrabold }}>
              {delta}
            </Text>
          </View>
        ) : null}
      </View>
      <View style={{ flexDirection: "row", alignItems: "baseline", gap: spacing[1] }}>
        <Text variant="value" color={s.value} numberOfLines={1} adjustsFontSizeToFit>
          {value}
        </Text>
        {unit ? (
          <Text variant="sm" color={s.unit}>
            {unit}
          </Text>
        ) : null}
      </View>
      <View style={{ flexDirection: "row", alignItems: "flex-end", justifyContent: "space-between", gap: spacing[1] }}>
        {sub ? (
          <Text variant="caption" color={s.sub} style={{ flex: 1 }} numberOfLines={2}>
            {sub}
          </Text>
        ) : (
          <View style={{ flex: 1 }} />
        )}
        {spark && spark.length > 1 ? <Sparkline data={spark} width={56} height={24} color={sparkColor} /> : null}
      </View>
    </View>
  )
}
