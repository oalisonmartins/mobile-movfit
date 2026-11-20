import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { spacing } from "@/constants/theme"
import { Switch } from "./Switch"

type Props = {
  label: string
  description?: string
  value: boolean
  onValueChange: (value: boolean) => void
  first?: boolean
}

export const SwitchRow = ({
  label,
  description,
  value,
  onValueChange,
  first,
}: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <Pressable
      onPress={() => onValueChange(!value)}
      style={[
        styles.container,
        {
          borderTopWidth: first ? 0 : 1,
          borderTopColor: colors.surface.divider,
        },
      ]}
    >
      <View style={styles.text}>
        <Text variant="bodyStrong">{label}</Text>
        {description ? (
          <Text variant="caption" tone="muted">
            {description}
          </Text>
        ) : null}
      </View>
      <Switch
        value={value}
        onValueChange={onValueChange}
        accessibilityLabel={label}
      />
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
