import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Delta } from "@/components/common/Delta"
import { type Tone } from "@/components/common/Feedback"
import { Text } from "@/components/common/Text"

type Props = {
  date: string
  value: string
  delta?: number
  unit: string
  tone: Tone
  isFirst: boolean
}

export const RecordRow = ({
  date,
  value,
  delta,
  unit,
  tone,
  isFirst,
}: Props) => {
  const {
    theme: { colors, spacing },
  } = useUnistyles()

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
      {delta ? <Delta value={delta} unit={unit} tone={tone} /> : null}
      <Text variant="bodyStrong" style={{ fontVariant: ["tabular-nums"] }}>
        {value}
      </Text>
    </View>
  )
}
