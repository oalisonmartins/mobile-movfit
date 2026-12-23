import { RefreshCw, TriangleAlert } from "lucide-react-native"
import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { Button } from "@/shared/components/button"
import { Text } from "@/shared/components/text"
import { ICON_BLOCK_SIZE } from "@/shared/constants/feedback"
import { radii, sizes, spacing } from "@/shared/theme"

interface ErrorStateProps {
  title?: string
  message?: string
  retryLabel?: string
  onRetry?: () => void
}

export function ErrorState({
  title = "Algo deu errado",
  message = "Confira a internet e tente de novo. O que você já registrou continua salvo.",
  retryLabel = "Tentar de novo",
  onRetry,
}: ErrorStateProps) {
  const {
    theme: { colors },
  } = useUnistyles()
  const errorColors = colors.status.error

  return (
    <View accessibilityRole="alert" style={styles.card}>
      <View style={styles.iconBlock}>
        <TriangleAlert size={sizes.icon.xl} color={errorColors.icon} />
      </View>

      <View style={styles.texts}>
        <Text variant="panelTitle" style={styles.centered}>
          {title}
        </Text>

        <Text variant="sm" tone="muted" style={styles.centered}>
          {message}
        </Text>
      </View>

      {!!onRetry && (
        <Button
          label={retryLabel}
          icon={RefreshCw}
          variant="outline"
          onPress={onRetry}
        />
      )}
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    card: {
      borderRadius: radii.card,
      paddingVertical: spacing[5.5],
      paddingHorizontal: spacing[4],
      alignItems: "center",
      gap: spacing[3],
      backgroundColor: theme.colors.surface.card,
    },
    iconBlock: {
      width: ICON_BLOCK_SIZE,
      height: ICON_BLOCK_SIZE,
      borderRadius: radii.tile,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: theme.colors.status.error.iconBackground,
    },
    texts: {
      gap: spacing[1],
    },
    centered: {
      textAlign: "center",
    },
  }
})
