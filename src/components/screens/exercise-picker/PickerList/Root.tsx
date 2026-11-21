import type { ReactNode } from "react"
import { ActivityIndicator, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { radii, spacing } from "@/constants/theme"

type Props = {
  title: string
  isFetching: boolean
  children: ReactNode
}

export const Root = ({ title, isFetching, children }: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text
          variant="label"
          tone="muted"
          accessibilityRole="header"
          style={styles.title}
        >
          {title}
        </Text>
        {isFetching ? (
          <ActivityIndicator
            size="small"
            color={colors.status.activityIndicator}
          />
        ) : null}
      </View>
      <View style={[styles.card, { backgroundColor: colors.surface.card }]}>
        {children}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: spacing[2],
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[2],
    paddingHorizontal: spacing[1],
  },
  title: {
    flex: 1,
  },
  card: {
    borderRadius: radii["2xl"],
    paddingHorizontal: spacing[4],
  },
})
