import { ChevronRight } from "lucide-react-native"
import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { useStatCard } from "./context"
import { styles } from "./styles"

type Props = {
  label: string
}

export const Header = ({ label }: Props) => {
  const { isPressable } = useStatCard()
  const {
    theme: { colors, sizes },
  } = useUnistyles()

  return (
    <View style={styles.header}>
      <Text
        variant="captionStrong"
        color={colors.statCard.label}
        numberOfLines={1}
        style={styles.label}
      >
        {label}
      </Text>

      {isPressable && (
        <ChevronRight size={sizes.icon.sm} color={colors.statCard.label} />
      )}
    </View>
  )
}
