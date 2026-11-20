import type { LucideIcon } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"

type Props = {
  title: string
  icon?: LucideIcon
  detail?: string
}

export const SectionTitle = ({ title, icon: Icon, detail }: Props) => {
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
      {Icon ? <Icon size={sizes.icon.xs} color={colors.text.muted} /> : null}
      <Text variant="overline" tone="muted" style={styles.title}>
        {title}
      </Text>
      {detail ? (
        <Text variant="caption" tone="muted">
          {detail}
        </Text>
      ) : null}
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
