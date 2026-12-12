import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { ICON_SIZE, ICON_TILE_SIZE } from "@/constants/auth/header"
import { radii, sizes, spacing } from "@/constants/theme"
import { Icon } from "@/presentation/components/shared/icon"
import type { IconName } from "@/presentation/components/shared/icon/icons"
import { Text } from "@/presentation/components/shared/text"
import { Navigation } from "./navigation"

interface HeaderProps {
  title: string
  subtitle: string
  icon?: IconName
  backLabel?: string
  closeLabel?: string
  onClose?: () => void
}

export const Header = ({
  title,
  subtitle,
  icon,
  backLabel,
  closeLabel,
  onClose,
}: HeaderProps) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const iconColors = colors.auth.headerIcon

  return (
    <View style={styles.container}>
      <Navigation
        backLabel={backLabel}
        closeLabel={closeLabel}
        onClose={onClose}
      />

      <View style={styles.content}>
        {!!icon && (
          <View
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
            style={styles.iconTile}
          >
            <Icon name={icon} size={ICON_SIZE} color={iconColors.icon} />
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

const styles = StyleSheet.create(theme => ({
  container: {
    gap: spacing[1],
  },
  content: {
    gap: spacing[5],
    paddingHorizontal: sizes.screen.paddingX + spacing[1],
  },
  iconTile: {
    width: ICON_TILE_SIZE,
    height: ICON_TILE_SIZE,
    borderRadius: radii.tile,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.auth.headerIcon.background,
  },
  texts: {
    gap: spacing[1.5],
  },
}))
