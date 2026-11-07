import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"

type Props = {
  label: string
  value: string
  isFirst?: boolean
}

export const Stat = ({ label, value, isFirst = false }: Props) => {
  const {
    theme: { colors, spacing },
  } = useUnistyles()
  const budget = colors.diet.budget

  return (
    <View
      style={{
        paddingTop: isFirst ? 0 : spacing[2],
        borderTopWidth: isFirst ? 0 : 1,
        borderTopColor: budget.divider,
      }}
    >
      <Text variant="caption" color={budget.label}>
        {label}
      </Text>
      <Text variant="bodyStrong" color={budget.value}>
        {value}
      </Text>
    </View>
  )
}
