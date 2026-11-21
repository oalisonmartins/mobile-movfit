import type { ReactNode } from "react"
import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { radii, sizes, spacing } from "@/constants/theme"

type Action = {
  label: string
  onPress: () => void
}

type Props = {
  title: string
  action?: Action
  children: ReactNode
}

export const Root = ({ title, action, children }: Props) => {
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
        {action ? (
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
        ) : null}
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
