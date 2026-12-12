import { Ellipsis, Pencil } from "lucide-react-native"
import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { sizes, spacing } from "@/constants/theme"
import { IconButton } from "@/presentation/components/shared/button"
import { Topbar } from "@/presentation/components/shared/topbar"
import { WORKOUT_COPY } from "@/presentation/copies/screens/workout"

interface WorkoutHeaderProps {
  initials: string
  progress: number
  onAvatarPress: () => void
  onEdit?: () => void
  onMore?: () => void
}

export const WorkoutHeader = ({
  initials,
  progress,
  onAvatarPress,
  onEdit,
  onMore,
}: WorkoutHeaderProps) => {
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
