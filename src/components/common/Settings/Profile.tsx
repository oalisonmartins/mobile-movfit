import { ChevronRight } from "lucide-react-native"
import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { getInitials } from "@/utils/get-initials"

const AVATAR_SIZE = 56

type Props = {
  name: string
  email: string
  detail?: string
  onPress: () => void
}

export const Profile = ({ name, email, detail, onPress }: Props) => {
  const {
    theme: { colors, radii, shadows, sizes, spacing },
  } = useUnistyles()

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${name}, ${email}. Editar perfil e metas`}
      style={({ pressed }) => [
        styles.container,
        {
          gap: spacing[3.5],
          padding: sizes.panel.padding,
          borderRadius: radii.card,
          borderWidth: 1,
          borderColor: colors.panel.featured.border,
          backgroundColor: colors.panel.featured.background,
          opacity: pressed ? 0.9 : 1,
        },
        shadows.card,
      ]}
    >
      <View
        style={[
          styles.avatar,
          {
            borderRadius: radii.full,
            backgroundColor: colors.topbar.avatarBackground,
          },
        ]}
      >
        <Text variant="sectionTitle" color={colors.topbar.avatarText}>
          {getInitials(name) || "·"}
        </Text>
      </View>

      <View style={styles.texts}>
        <Text variant="panelTitle" numberOfLines={1}>
          {name}
        </Text>
        <Text variant="sm" tone="muted" numberOfLines={1}>
          {email}
        </Text>
        {detail ? (
          <Text
            variant="captionStrong"
            tone="brand"
            numberOfLines={1}
            style={{ marginTop: spacing[0.5] }}
          >
            {detail}
          </Text>
        ) : null}
      </View>

      <ChevronRight size={sizes.icon.md} color={colors.text.muted} />
    </Pressable>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    alignItems: "center",
    justifyContent: "center",
  },
  texts: {
    flex: 1,
  },
})
