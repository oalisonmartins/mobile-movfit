import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"

type Props = {
  label: string
  value: string
  first?: boolean
}

export const KeyValueRow = ({ label, value, first }: Props) => {
  const {
    theme: { colors, spacing },
  } = useUnistyles()

  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        gap: spacing[3],
        paddingVertical: 11,
        borderTopWidth: first ? 0 : 1,
        borderTopColor: colors.surface.divider,
      }}
    >
      <Text tone="muted">{label}</Text>
      <Text variant="bodyStrong" style={{ flexShrink: 1, textAlign: "right" }}>
        {value}
      </Text>
    </View>
  )
}
