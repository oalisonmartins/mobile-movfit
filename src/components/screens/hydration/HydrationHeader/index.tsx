import { ChevronLeft, SlidersHorizontal } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { IconButton } from "@/components/common/Button"
import { Icon } from "@/components/common/Icon"
import { Text } from "@/components/common/Text"
import { sizes, spacing } from "@/constants/theme"
import { HYDRATION_COPY } from "@/copies/screens/hydration"

type Props = {
  onBack: () => void
  onOpenSettings: () => void
}

export const HydrationHeader = ({ onBack, onOpenSettings }: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <View style={styles.container}>
      <IconButton
        icon={ChevronLeft}
        tone="ghost"
        iconSize={sizes.icon.xl}
        iconColor={colors.text.primary}
        accessibilityLabel={HYDRATION_COPY.back}
        onPress={onBack}
      />
      <View style={styles.title}>
        <Icon
          name="droplet"
          size={sizes.icon.md}
          color={colors.area.hydration.accent}
        />
        <Text variant="panelTitle" accessibilityRole="header">
          {HYDRATION_COPY.title}
        </Text>
      </View>
      <IconButton
        icon={SlidersHorizontal}
        tone="ghost"
        iconSize={sizes.icon.lg}
        iconColor={colors.text.secondary}
        accessibilityLabel={HYDRATION_COPY.settings}
        onPress={onOpenSettings}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[2],
  },
  title: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[1.5],
  },
})
