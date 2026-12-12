import type { LucideIcon } from "lucide-react-native"
import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { Text } from "@/presentation/components/shared/text"

interface SectionTitleProps {
  title: string
  icon?: LucideIcon
  detail?: string
}

export const SectionTitle = ({
  title,
  icon: Icon,
  detail,
}: SectionTitleProps) => {
  const {
    theme: { colors, sizes, spacing },
  } = useUnistyles()

  return (
    <View
      style={[
        styles.container,
        { gap: spacing[1.5], marginTop: spacing[2], marginBottom: spacing[1] },
      ]}
    >
      {!!Icon && <Icon size={sizes.icon.xs} color={colors.text.muted} />}

      <Text variant="overline" tone="muted" style={styles.title}>
        {title}
      </Text>

      {!!detail && (
        <Text variant="caption" tone="muted">
          {detail}
        </Text>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
  },
  title: {
    flex: 1,
  },
})
