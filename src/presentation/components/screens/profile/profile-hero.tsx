import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import {
  AVATAR_SIZE,
  INITIALS_FONT_SIZE,
  NAME_FONT_SIZE,
} from "@/constants/profile/profile-hero"
import { fonts, radii, spacing } from "@/constants/theme"
import { Text } from "@/presentation/components/shared/text"

interface ProfileHeroProps {
  initials: string
  name: string
  summary: string | null
}

export const ProfileHero = ({ initials, name, summary }: ProfileHeroProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.avatar}>
        <Text style={styles.initials}>{initials}</Text>
      </View>

      <View style={styles.texts}>
        <Text style={styles.name} accessibilityRole="header">
          {name}
        </Text>

        {!!summary && (
          <Text variant="sm" tone="muted" style={styles.centered}>
            {summary}
          </Text>
        )}
      </View>
    </View>
  )
}

const styles = StyleSheet.create(theme => ({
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
    backgroundColor: theme.colors.topbar.avatarBackground,
  },
  initials: {
    fontFamily: fonts.extrabold,
    fontSize: INITIALS_FONT_SIZE,
    color: theme.colors.topbar.avatarText,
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
}))
