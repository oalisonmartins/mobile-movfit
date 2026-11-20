import type { LucideIcon } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Panel } from "@/components/common/Panel"
import { Text } from "@/components/common/Text"

type Props = {
  icon: LucideIcon
  tone: "reached" | "pending"
  title: string
  description: string
}

export const GoalNotice = ({ icon: Icon, tone, title, description }: Props) => {
  const {
    theme: { colors, radii, sizes, spacing },
  } = useUnistyles()
  const noticeColors = colors.workout.goalNotice[tone]

  return (
    <Panel.Root>
      <View
        accessible
        accessibilityLabel={`${title}. ${description}`}
        style={[styles.container, { gap: spacing[3] }]}
      >
        <View
          style={[
            styles.iconBox,
            {
              width: sizes.iconBox.md,
              height: sizes.iconBox.md,
              borderRadius: radii.lg,
              backgroundColor: noticeColors.background,
            },
          ]}
        >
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

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconBox: {
    alignItems: "center",
    justifyContent: "center",
  },
  texts: {
    flex: 1,
  },
})
