import { View } from "react-native"
import { Text } from "@/components/common/Text"
import { useTheme } from "@/contexts/theme"

type Props = {
  label: string
  value: string
  isFirst?: boolean
}

export const Stat = ({ label, value, isFirst = false }: Props) => {
  const { colors, spacing } = useTheme()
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
