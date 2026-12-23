import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  HALO_SIZE,
  ICON_SIZE,
  ICON_STROKE_WIDTH,
} from "@/presentation/constants/auth/result-message"
import { ResultMessageTone } from "@/presentation/types/auth"
import { Icon } from "@/shared/components/icon"
import { Text } from "@/shared/components/text"
import { IconName } from "@/shared/types/icon"

interface AuthResultMessageProps {
  icon: IconName
  title: string
  message: string
  tone?: ResultMessageTone
  children?: React.ReactNode
}

export function AuthResultMessage({
  icon,
  title,
  message,
  children,
  tone = "brand",
}: AuthResultMessageProps) {
  const {
    theme: { colors },
  } = useUnistyles()

  styles.useVariants({ tone })

  const toneColors = colors.auth.result[tone]

  return (
    <View style={styles.container}>
      <View
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        style={styles.halo}
      >
        <Icon
          name={icon}
          size={ICON_SIZE}
          color={toneColors.icon}
          strokeWidth={ICON_STROKE_WIDTH}
        />
      </View>

      <View style={styles.textsContainer}>
        <Text
          variant="pageTitle"
          accessibilityRole="header"
          style={styles.text}
        >
          {title}
        </Text>

        <Text variant="bodyLg" tone="secondary" style={styles.text}>
          {message}
        </Text>
      </View>

      {children}
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    container: {
      flexGrow: 1,
      justifyContent: "center",
      alignItems: "center",
      gap: theme.spacing[5],
      paddingHorizontal: theme.sizes.screen.paddingX + theme.spacing[3],
    },
    halo: {
      width: HALO_SIZE,
      height: HALO_SIZE,
      borderRadius: theme.radii.full,
      alignItems: "center",
      justifyContent: "center",
      variants: {
        tone: {
          warning: {
            backgroundColor: theme.colors.auth.result.warning.background,
          },
          brand: {
            backgroundColor: theme.colors.auth.result.brand.background,
          },
        },
      },
    },
    textsContainer: {
      gap: theme.spacing[2],
    },
    text: {
      textAlign: "center",
    },
  }
})
