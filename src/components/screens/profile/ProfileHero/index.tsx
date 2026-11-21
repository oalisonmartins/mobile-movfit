import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { fonts, radii, spacing } from "@/constants/theme"

const AVATAR_SIZE = 88
const INITIALS_FONT_SIZE = 30
const NAME_FONT_SIZE = 22

type Props = {
  initials: string
  name: string
  summary: string | null
}

export const ProfileHero = ({ initials, name, summary }: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.avatar,
          { backgroundColor: colors.topbar.avatarBackground },
        ]}
      >
        <Text style={[styles.initials, { color: colors.topbar.avatarText }]}>
          {initials}
        </Text>
      </View>
      <View style={styles.texts}>
        <Text style={styles.name} accessibilityRole="header">
          {name}
        </Text>
        {summary ? (
          <Text variant="sm" tone="muted" style={styles.centered}>
            {summary}
          </Text>
        ) : null}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    gap: spacing[2.5],
  },
  avatar: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: radii.full,
    alignItems: "center",
    justifyContent: "center",
  },
  initials: {
    fontFamily: fonts.extrabold,
    fontSize: INITIALS_FONT_SIZE,
  },
  texts: {
    alignItems: "center",
    gap: spacing[0.5],
  },
  name: {
    fontFamily: fonts.extrabold,
    fontSize: NAME_FONT_SIZE,
    textAlign: "center",
  },
  centered: {
    textAlign: "center",
  },
})
