import { View } from "react-native"
import { Delta } from "@/components/common/Delta"
import { type Tone } from "@/components/common/Feedback"
import { Text } from "@/components/common/Text"
import { useTheme } from "@/contexts/theme"

type Props = {
  date: string
  value: string
  delta?: number
  tone: Tone
  isFirst: boolean
}

export const RecordRow = ({ date, value, delta, tone, isFirst }: Props) => {
  const { colors, spacing } = useTheme()

  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: spacing[3],
        paddingTop: isFirst ? 0 : spacing[3],
        borderTopWidth: isFirst ? 0 : 1,
        borderTopColor: colors.surface.divider,
      }}
    >
      <Text tone="muted" style={{ flex: 1 }}>
        {date}
      </Text>
      {delta ? <Delta value={delta} unit="kg" tone={tone} /> : null}
      <Text variant="bodyStrong" style={{ fontVariant: ["tabular-nums"] }}>
        {value}
      </Text>
    </View>
  )
}
