import { View } from "react-native"
import { Text } from "@/presentation/components/shared/text"
import { styles } from "./styles"

interface BadgeProps {
  count: number
}

export const Badge = ({ count }: BadgeProps) => (
  <View style={styles.badge}>
    <Text variant="micro" style={styles.badgeLabel}>
      {count > 9 ? "9+" : count}
    </Text>
  </View>
)
