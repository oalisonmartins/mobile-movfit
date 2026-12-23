import { View } from "react-native"
import { Text } from "@/shared/components/text"
import { styles } from "./styles"

interface BadgeProps {
  count: number
}

export function Badge({ count }: BadgeProps) {
  return (
    <View style={styles.badge}>
      <Text variant="micro" style={styles.badgeLabel}>
        {count > 9 ? "9+" : count}
      </Text>
    </View>
  )
}
