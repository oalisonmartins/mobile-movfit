import { Pressable, StyleSheet, View } from "react-native"
import { spacing } from "@/constants/theme"
import { useTheme } from "@/contexts/theme"
import { Text } from "../Text"
import { Switch } from "./Switch"

type SwitchRowProps = {
  label: string
  description?: string
  value: boolean
  onValueChange: (value: boolean) => void
  first?: boolean
}

export const SwitchRow = ({ label, description, value, onValueChange, first }: SwitchRowProps) => {
  const { colors } = useTheme()

  return (
    <Pressable
      onPress={() => onValueChange(!value)}
      style={[styles.container, { borderTopWidth: first ? 0 : 1, borderTopColor: colors.surface.divider }]}
    >
      <View style={styles.text}>
        <Text variant="bodyStrong">{label}</Text>
        {description ? (
          <Text variant="caption" tone="muted">
            {description}
          </Text>
        ) : null}
      </View>
      <Switch value={value} onValueChange={onValueChange} accessibilityLabel={label} />
    </Pressable>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[3],
    minHeight: 62,
  },
  text: {
    flex: 1,
  },
})
