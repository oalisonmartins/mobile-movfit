import type { ReactNode } from "react"
import { ActivityIndicator, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { Text } from "@/shared/components/text"
import { radii, spacing } from "@/shared/theme"

interface RootProps {
  children: ReactNode
  title: string
  isFetching: boolean
}

export function Root({ children, title, isFetching }: RootProps) {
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

        {isFetching && (
          <ActivityIndicator
            size="small"
            color={colors.status.activityIndicator}
          />
        )}
      </View>

      <View style={styles.card}>{children}</View>
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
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
      backgroundColor: theme.colors.surface.card,
    },
  }
})
