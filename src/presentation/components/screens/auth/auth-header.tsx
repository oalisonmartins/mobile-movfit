import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  HEADER_ICON_SIZE,
  HEADER_ICON_TILE_SIZE,
} from "@/presentation/constants/auth/header"
import { Icon } from "@/shared/components/icon"
import { Text } from "@/shared/components/text"
import { IconName } from "@/shared/types/icon"
import { AuthNavigation } from "./auth-navigation"

interface AuthHeaderProps {
  title: string
  subtitle: string
  icon?: IconName
  backLabel?: string
  closeLabel?: string
  onClose?: () => void
}

export function AuthHeader({
  title,
  subtitle,
  icon,
  backLabel,
  closeLabel,
  onClose,
}: AuthHeaderProps) {
  const {
    theme: { colors },
  } = useUnistyles()

  const iconColors = colors.auth.headerIcon

  return (
    <View style={styles.container}>
      <AuthNavigation
        backLabel={backLabel}
        closeLabel={closeLabel}
        onClose={onClose}
      />

      <View style={styles.content}>
        {icon && (
          <View
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
            style={styles.iconTile}
          >
            <Icon name={icon} size={HEADER_ICON_SIZE} color={iconColors.icon} />
          </View>
        )}

        <View style={styles.texts}>
          <Text variant="pageTitle" accessibilityRole="header">
            {title}
          </Text>

          <Text variant="bodyLg" tone="secondary">
            {subtitle}
          </Text>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    container: {
      gap: theme.spacing[1],
    },
    content: {
      gap: theme.spacing[5],
      paddingHorizontal: theme.sizes.screen.paddingX + theme.spacing[1],
    },
    iconTile: {
      HEADER_width: HEADER_ICON_TILE_SIZE,
      HEADER_height: HEADER_ICON_TILE_SIZE,
      borderRadius: theme.radii.tile,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: theme.colors.auth.headerIcon.background,
    },
    texts: {
      gap: theme.spacing[1.5],
    },
  }
})
