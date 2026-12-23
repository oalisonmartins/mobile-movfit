import { Bell, Plus } from "lucide-react-native"
import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { PROGRESS_COPY } from "@/presentation/copies/screens/progress"
import { Button, IconButton } from "@/shared/components/button"
import { Topbar } from "@/shared/components/topbar"
import { sizes, spacing } from "@/shared/theme"

interface ProgressHeaderProps {
  initials: string
  progress: number
  onAvatarPress: () => void
  onReminder: () => void
  onNewMeasurement?: () => void
}

export function ProgressHeader({
  initials,
  progress,
  onAvatarPress,
  onReminder,
  onNewMeasurement,
}: ProgressHeaderProps) {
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

      {onNewMeasurement ? (
        <Button
          label={PROGRESS_COPY.newMeasurement}
          icon={Plus}
          size="sm"
          onPress={onNewMeasurement}
        />
      ) : (
        <IconButton
          icon={Bell}
          tone="ghost"
          iconSize={sizes.icon.lg}
          iconColor={colors.text.secondary}
          accessibilityLabel={PROGRESS_COPY.reminder}
          onPress={onReminder}
        />
      )}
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
