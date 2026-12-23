import type { LucideIcon } from "lucide-react-native"
import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { Panel } from "@/shared/components/panel"
import { Text } from "@/shared/components/text"
import { radii, sizes } from "@/shared/theme"

interface GoalNoticeProps {
  icon: LucideIcon
  tone: "reached" | "pending"
  title: string
  description: string
}

export function GoalNotice({
  icon: Icon,
  tone,
  title,
  description,
}: GoalNoticeProps) {
  const {
    theme: { colors, sizes, spacing },
  } = useUnistyles()

  styles.useVariants({ tone })

  const noticeColors = colors.workout.goalNotice[tone]

  return (
    <Panel.Root>
      <View
        accessible
        accessibilityLabel={`${title}. ${description}`}
        style={[styles.container, { gap: spacing[3] }]}
      >
        <View style={styles.iconBox}>
          <Icon size={sizes.icon.md} color={noticeColors.icon} />
        </View>

        <View style={[styles.texts, { gap: spacing[0.5] }]}>
          <Text variant="bodyStrong">{title}</Text>

          <Text variant="sm" tone="muted">
            {description}
          </Text>
        </View>
      </View>
    </Panel.Root>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    container: {
      flexDirection: "row",
      alignItems: "center",
    },
    iconBox: {
      alignItems: "center",
      justifyContent: "center",
      width: sizes.iconBox.md,
      height: sizes.iconBox.md,
      borderRadius: radii.lg,
      variants: {
        tone: {
          reached: {
            backgroundColor: theme.colors.workout.goalNotice.reached.background,
          },
          pending: {
            backgroundColor: theme.colors.workout.goalNotice.pending.background,
          },
        },
      },
    },
    texts: {
      flex: 1,
    },
  }
})
