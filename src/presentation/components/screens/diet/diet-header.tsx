import { Ellipsis, Pencil, Plus } from "lucide-react-native"
import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { sizes, spacing } from "@/constants/theme"
import { IconButton } from "@/presentation/components/shared/button"
import { Topbar } from "@/presentation/components/shared/topbar"
import { DIET_COPY } from "@/presentation/copies/screens/diet"

interface DietHeaderProps {
  initials: string
  progress: number
  onAvatarPress: () => void
  onEdit?: () => void
  onMore?: () => void
  onNewRecipe?: () => void
}

export const DietHeader = ({
  initials,
  progress,
  onAvatarPress,
  onEdit,
  onMore,
  onNewRecipe,
}: DietHeaderProps) => {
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
          accessibilityLabel={DIET_COPY.edit}
          onPress={onEdit}
        />
      )}

      {!!onNewRecipe && (
        <IconButton
          icon={Plus}
          tone="ghost"
          iconSize={sizes.icon.xl}
          iconColor={colors.text.secondary}
          accessibilityLabel={DIET_COPY.newRecipe}
          onPress={onNewRecipe}
        />
      )}

      {!!onMore && (
        <IconButton
          icon={Ellipsis}
          tone="ghost"
          iconSize={sizes.icon.lg}
          iconColor={colors.text.secondary}
          accessibilityLabel={DIET_COPY.more}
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
