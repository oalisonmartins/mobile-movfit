import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { styles } from "./styles"

type Props = {
  value: string
  unit?: string
}

export const Value = ({ value, unit }: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <View style={styles.value}>
      <Text
        variant="value"
        color={colors.statCard.value}
        numberOfLines={1}
        adjustsFontSizeToFit
      >
        {value}
      </Text>

      {unit && (
        <Text variant="sm" color={colors.statCard.unit}>
          {unit}
        </Text>
      )}
    </View>
  )
}
