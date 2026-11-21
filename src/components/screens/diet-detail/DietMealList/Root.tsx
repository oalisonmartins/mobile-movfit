import type { ReactNode } from "react"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { radii, spacing } from "@/constants/theme"

type Props = {
  title: string
  children: ReactNode
}

export const Root = ({ title, children }: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <View style={styles.container}>
      <Text
        variant="label"
        tone="secondary"
        accessibilityRole="header"
        style={styles.title}
      >
        {title}
      </Text>
      <View style={[styles.card, { backgroundColor: colors.dietDetail.card }]}>
        {children}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: spacing[2],
  },
  title: {
    paddingHorizontal: spacing[1],
  },
  card: {
    borderRadius: radii.card,
    paddingLeft: spacing[3.5],
    paddingRight: spacing[3],
  },
})
