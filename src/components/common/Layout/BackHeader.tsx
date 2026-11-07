import { ChevronLeft } from "lucide-react-native"
import { type ReactNode } from "react"
import { View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { IconButton } from "@/components/common/Button"
import { Text } from "@/components/common/Text"
import { useTheme } from "@/contexts/theme"

type Props = {
  title: string
  onBack: () => void
  right?: ReactNode
}

export const BackHeader = ({ title, onBack, right }: Props) => {
  const { colors, spacing } = useTheme()
  const insets = useSafeAreaInsets()
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: spacing[2],
        paddingHorizontal: spacing[3],
        paddingTop: insets.top + spacing[1.5],
        paddingBottom: spacing[1.5],
        backgroundColor: colors.surface.glass,
        borderBottomWidth: 1,
        borderBottomColor: colors.surface.border,
      }}
    >
      <IconButton
        icon={ChevronLeft}
        onPress={onBack}
        accessibilityLabel="Voltar"
        iconColor={colors.header.backButton.icon}
      />
      <Text variant="panelTitle" style={{ flex: 1 }} numberOfLines={1} accessibilityRole="header">
        {title}
      </Text>
      {right}
    </View>
  )
}
