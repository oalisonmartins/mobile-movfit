import { Ellipsis, Pencil } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { IconButton } from "@/components/common/Button"
import { Topbar } from "@/components/common/Topbar"
import { sizes, spacing } from "@/constants/theme"
import { WORKOUT_COPY } from "@/copies/screens/workout"

type Props = {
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
      {onEdit ? (
        <IconButton
          icon={Pencil}
          tone="ghost"
          iconSize={sizes.icon.lg}
          iconColor={colors.text.secondary}
          accessibilityLabel={WORKOUT_COPY.edit}
          onPress={onEdit}
        />
      ) : null}
      {onMore ? (
        <IconButton
          icon={Ellipsis}
          tone="ghost"
          iconSize={sizes.icon.lg}
          iconColor={colors.text.secondary}
          accessibilityLabel={WORKOUT_COPY.more}
          onPress={onMore}
        />
      ) : null}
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
