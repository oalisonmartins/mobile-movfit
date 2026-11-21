import { Bell } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { IconButton } from "@/components/common/Button"
import { Topbar } from "@/components/common/Topbar"
import { sizes, spacing } from "@/constants/theme"
import { PROGRESS_COPY } from "@/copies/screens/progress"

type Props = {
  initials: string
  progress: number
  onAvatarPress: () => void
  onReminder: () => void
}

export const ProgressHeader = ({
  initials,
  progress,
  onAvatarPress,
  onReminder,
}: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <View style={styles.container}>
      <Topbar.Avatar
        initials={initials}
        progress={progress}
        onPress={onAvatarPress}
      />
      <View style={styles.spacer} />
      <IconButton
        icon={Bell}
        tone="ghost"
        iconSize={sizes.icon.lg}
        iconColor={colors.text.secondary}
        accessibilityLabel={PROGRESS_COPY.reminder}
        onPress={onReminder}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[1],
  },
  spacer: {
    flex: 1,
  },
})
