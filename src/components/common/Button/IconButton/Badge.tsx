import { View } from "react-native"
import { Text } from "@/components/common/Text"
import { styles } from "./styles"

type Props = {
  count: number
}

export const Badge = ({ count }: Props) => (
  <View style={styles.badge}>
    <Text variant="micro" style={styles.badgeLabel}>
      {count > 9 ? "9+" : count}
    </Text>
  </View>
)
