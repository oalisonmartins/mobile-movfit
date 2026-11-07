import { ChevronRight } from "lucide-react-native"
import { Pressable, View } from "react-native"
import { Sparkline } from "@/components/common/Charts"
import { Text } from "@/components/common/Text"
import { useTheme } from "@/contexts/theme"

type Props = {
  label: string
  value: string
  unit?: string
  sub?: string
  spark?: number[]
  sparkColor?: string
  onPress?: () => void
}

export const StatCard = ({ label, value, unit, sub, spark, sparkColor, onPress }: Props) => {
  const { colors, shadows, radii, spacing, sizes } = useTheme()
  const s = colors.statCard
  const accessibilityLabel = `${label}: ${value}${unit ? ` ${unit}` : ""}${sub ? `, ${sub}` : ""}`

  const card = (
    <View
      accessible={!onPress}
      accessibilityLabel={onPress ? undefined : accessibilityLabel}
      style={[
        {
          flex: 1,
          minWidth: onPress ? undefined : "45%",
          backgroundColor: s.background,
          borderRadius: radii.card,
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
        {onPress ? <ChevronRight size={sizes.icon.sm} color={s.label} /> : null}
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
        {spark && spark.length > 1 ? (
          <Sparkline data={spark} width={56} height={24} color={sparkColor ?? colors.progress.fill} />
        ) : null}
      </View>
    </View>
  )

  if (!onPress) return card

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={({ pressed }) => ({ flex: 1, minWidth: "45%", opacity: pressed ? 0.85 : 1 })}
    >
      {card}
    </Pressable>
  )
}
