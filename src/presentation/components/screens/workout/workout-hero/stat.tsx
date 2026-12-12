import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/presentation/components/shared/text"

interface StatProps {
  value: string
  label: string
  hasDivider?: boolean
}

export const Stat = ({ value, label, hasDivider = false }: StatProps) => {
  const {
    theme: { colors, spacing },
  } = useUnistyles()
  const featured = colors.panel.featured

  return (
    <View
      accessible
      accessibilityLabel={`${value} ${label}`}
      style={{
        flex: 1,
        paddingLeft: hasDivider ? spacing[3] : 0,
        borderLeftWidth: hasDivider ? 1 : 0,
        borderLeftColor: colors.workout.hero.divider,
      }}
    >
      <Text
        variant="sectionTitle"
        color={featured.title}
        style={{ fontVariant: ["tabular-nums"] }}
      >
        {value}
      </Text>

      <Text variant="caption" color={featured.text}>
        {label}
      </Text>
    </View>
  )
}
