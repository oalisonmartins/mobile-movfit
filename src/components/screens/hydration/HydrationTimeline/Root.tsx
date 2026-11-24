import type { ReactNode } from "react"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { radii, spacing } from "@/constants/theme"
import { HYDRATION_COPY } from "@/copies/screens/hydration"

type Props = {
  children: ReactNode
}

export const Root = ({ children }: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <View style={styles.container}>
      <Text
        variant="label"
        tone="muted"
        accessibilityRole="header"
        style={styles.title}
      >
        {HYDRATION_COPY.today}
      </Text>
      <View
        style={[
          styles.card,
          { backgroundColor: colors.hydration.timeline.background },
        ]}
      >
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
    paddingVertical: spacing[0.5],
    paddingHorizontal: spacing[4],
  },
})
