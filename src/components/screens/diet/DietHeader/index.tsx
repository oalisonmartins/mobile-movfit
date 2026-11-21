import { Ellipsis, Pencil, Plus } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { IconButton } from "@/components/common/Button"
import { Topbar } from "@/components/common/Topbar"
import { sizes, spacing } from "@/constants/theme"
import { DIET_COPY } from "@/copies/screens/diet"

type Props = {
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
          accessibilityLabel={DIET_COPY.edit}
          onPress={onEdit}
        />
      ) : null}
      {onNewRecipe ? (
        <IconButton
          icon={Plus}
          tone="ghost"
          iconSize={sizes.icon.xl}
          iconColor={colors.text.secondary}
          accessibilityLabel={DIET_COPY.newRecipe}
          onPress={onNewRecipe}
        />
      ) : null}
      {onMore ? (
        <IconButton
          icon={Ellipsis}
          tone="ghost"
          iconSize={sizes.icon.lg}
          iconColor={colors.text.secondary}
          accessibilityLabel={DIET_COPY.more}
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
