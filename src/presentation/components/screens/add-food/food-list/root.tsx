import type { ReactNode } from "react"
import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { radii, sizes, spacing } from "@/constants/theme"
import { Text } from "@/presentation/components/shared/text"

type Action = {
  label: string
  onPress: () => void
}

interface RootProps {
  children: ReactNode
  title: string
  action?: Action
}

export const Root = ({ children, title, action }: RootProps) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const { addFood } = colors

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

        {!!action && (
          <Pressable
            onPress={action.onPress}
            accessibilityRole="button"
            hitSlop={spacing[2]}
            style={styles.action}
          >
            <Text variant="label" color={addFood.sectionAction}>
              {action.label}
            </Text>
          </Pressable>
        )}
      </View>

      <View style={[styles.card, { backgroundColor: addFood.card }]}>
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
    justifyContent: "space-between",
    gap: spacing[3],
    paddingHorizontal: spacing[1],
    minHeight: sizes.minTouch - spacing[2],
  },
  title: {
    flex: 1,
  },
  action: {
    paddingVertical: spacing[1],
  },
  card: {
    borderRadius: radii.card,
    paddingVertical: spacing[0.5],
    paddingHorizontal: spacing[3.5],
  },
})
