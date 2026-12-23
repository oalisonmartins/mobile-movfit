import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import {
  AVATAR_SIZE,
  INITIALS_FONT_SIZE,
  NAME_FONT_SIZE,
} from "@/presentation/constants/profile/profile-hero"
import { UseProfileOverviewReturn } from "@/presentation/hooks/screens/profile/use-profile-overview"
import { Text } from "@/shared/components/text"
import { fonts, radii, spacing } from "@/shared/theme"

interface ProfileHeroProps {
  hero: UseProfileOverviewReturn["hero"]
}

export function ProfileHero({ hero }: ProfileHeroProps) {
  return (
    <View style={styles.container}>
      <View style={styles.avatar}>
        <Text style={styles.initials}>{hero.initials}</Text>
      </View>

      <View style={styles.texts}>
        <Text style={styles.name} accessibilityRole="header">
          {hero.name}
        </Text>

        {Boolean(hero.summary) && (
          <Text variant="sm" tone="muted" style={styles.centered}>
            {hero.summary}
          </Text>
        )}
      </View>
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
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
  }
})
