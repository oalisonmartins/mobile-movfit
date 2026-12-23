import { Ellipsis, Pencil } from "lucide-react-native"
import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { WORKOUT_COPY } from "@/presentation/copies/screens/workout"
import { IconButton } from "@/shared/components/button"
import { Topbar } from "@/shared/components/topbar"
import { sizes, spacing } from "@/shared/theme"

interface WorkoutHeaderProps {
  initials: string
  progress: number
  onAvatarPress: () => void
  onEdit?: () => void
  onMore?: () => void
}

export function WorkoutHeader({
  initials,
  progress,
  onAvatarPress,
  onEdit,
  onMore,
}: WorkoutHeaderProps) {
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

      {!!onEdit && (
        <IconButton
          icon={Pencil}
          tone="ghost"
          iconSize={sizes.icon.lg}
          iconColor={colors.text.secondary}
          accessibilityLabel={WORKOUT_COPY.edit}
          onPress={onEdit}
        />
      )}

      {!!onMore && (
        <IconButton
          icon={Ellipsis}
          tone="ghost"
          iconSize={sizes.icon.lg}
          iconColor={colors.text.secondary}
          accessibilityLabel={WORKOUT_COPY.more}
          onPress={onMore}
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
