import { RefreshCw, TriangleAlert } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Button } from "@/components/common/Button"
import { Text } from "@/components/common/Text"
import { radii, sizes, spacing } from "@/constants/theme"

const ICON_BLOCK_SIZE = 52

type Props = {
  title?: string
  message?: string
  retryLabel?: string
  onRetry?: () => void
}

export const ErrorState = ({
  title = "Algo deu errado",
  message = "Confira a internet e tente de novo. O que você já registrou continua salvo.",
  retryLabel = "Tentar de novo",
  onRetry,
}: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const errorColors = colors.status.error

  return (
    <View
      accessibilityRole="alert"
      style={[styles.card, { backgroundColor: colors.surface.card }]}
    >
      <View
        style={[
          styles.iconBlock,
          { backgroundColor: errorColors.iconBackground },
        ]}
      >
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
      {onRetry ? (
        <Button
          label={retryLabel}
          icon={RefreshCw}
          variant="outline"
          onPress={onRetry}
        />
      ) : null}
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radii.card,
    paddingVertical: spacing[5.5],
    paddingHorizontal: spacing[4],
    alignItems: "center",
    gap: spacing[3],
  },
  iconBlock: {
    width: ICON_BLOCK_SIZE,
    height: ICON_BLOCK_SIZE,
    borderRadius: radii.tile,
    alignItems: "center",
    justifyContent: "center",
  },
  texts: {
    gap: spacing[1],
  },
  centered: {
    textAlign: "center",
  },
})
