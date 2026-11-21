import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Icon } from "@/components/common/Icon"
import type { IconName } from "@/components/common/Icon/icons"
import { Text } from "@/components/common/Text"
import { radii, sizes, spacing } from "@/constants/theme"
import { Navigation } from "./Navigation"

const ICON_TILE_SIZE = 56
const ICON_SIZE = 26

type Props = {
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
}: Props) => {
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
        {icon ? (
          <View
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
            style={[
              styles.iconTile,
              { backgroundColor: iconColors.background },
            ]}
          >
            <Icon name={icon} size={ICON_SIZE} color={iconColors.icon} />
          </View>
        ) : null}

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

const styles = StyleSheet.create({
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
  },
  texts: {
    gap: spacing[1.5],
  },
})
