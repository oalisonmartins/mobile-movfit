import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { styles } from "./styles"

type Props = {
  children: string
}

export const Description = ({ children }: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <Text
      variant="caption"
      color={colors.statCard.sub}
      numberOfLines={2}
      style={styles.description}
    >
      {children}
    </Text>
  )
}
