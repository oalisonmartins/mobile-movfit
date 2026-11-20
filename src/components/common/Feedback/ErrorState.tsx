import { RefreshCw, TriangleAlert } from "lucide-react-native"
import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Button } from "@/components/common/Button"
import { Text } from "@/components/common/Text"

type Props = {
  message?: string
  onRetry?: () => void
}

export const ErrorState = ({
  message = "Não foi possível carregar os dados.",
  onRetry,
}: Props) => {
  const {
    theme: { colors, shadows, radii, spacing, sizes },
  } = useUnistyles()
  const e = colors.status.error
  return (
    <View
      style={[
        {
          backgroundColor: colors.surface.card,
          borderRadius: radii["2xl"],
          borderWidth: 1,
          borderColor: colors.surface.border,
          padding: spacing[6],
          alignItems: "center",
          gap: spacing[3],
        },
        shadows.card,
      ]}
    >
      <View
        style={{
          width: 56,
          height: 56,
          borderRadius: radii.card,
          backgroundColor: e.iconBackground,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <TriangleAlert size={sizes.icon.xl} color={e.icon} />
      </View>
      <Text variant="panelTitle" style={{ textAlign: "center" }}>
        Algo deu errado
      </Text>
      <Text tone="muted" style={{ textAlign: "center" }}>
        {message}
      </Text>
      {onRetry ? (
        <Button
          label="Tentar novamente"
          icon={RefreshCw}
          variant="outline"
          onPress={onRetry}
        />
      ) : null}
    </View>
  )
}
