import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { Text } from "@/shared/components/text"
import { SectionVariant } from "@/shared/types/settings"

interface SettingsSectionProps {
  children: React.ReactNode
  title?: string
  footer?: string
  variant?: SectionVariant
}

export function SettingsSection({
  children,
  title,
  footer,
  variant = "list",
}: SettingsSectionProps) {
  styles.useVariants({ variant })

  return (
    <View style={styles.titleContainer}>
      {Boolean(title) && (
        <Text
          variant="label"
          tone="muted"
          accessibilityRole="header"
          style={styles.title}
        >
          {title}
        </Text>
      )}

      <View style={styles.childrenContainer}>{children}</View>

      {Boolean(footer) && (
        <Text variant="caption" tone="muted" style={styles.footer}>
          {footer}
        </Text>
      )}
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    titleContainer: {
      gap: theme.spacing[2],
    },
    title: {
      paddingHorizontal: theme.spacing[1],
    },
    footer: {
      paddingHorizontal: theme.spacing[1],
    },
    childrenContainer: {
      variants: {
        variant: {
          plain: {
            gap: theme.spacing[2],
          },
          form: {
            gap: theme.sizes.panel.gap,
            paddingVertical: theme.sizes.panel.padding,
          },
          list: {
            gap: 0,
            paddingHorizontal: theme.sizes.panel.padding,
            paddingVertical: theme.spacing[0.5],
            borderRadius: theme.radii["2xl"],
            backgroundColor: theme.colors.panel.background,
          },
        },
      },
    },
  }
})
