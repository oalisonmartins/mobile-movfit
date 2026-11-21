import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Icon } from "@/components/common/Icon"
import { Text } from "@/components/common/Text"
import { radii, sizes, spacing } from "@/constants/theme"

type Props = {
  text: string
}

export const SuggestedNotice = ({ text }: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <View
      style={[styles.container, { backgroundColor: colors.palette.brandTint }]}
    >
      <Icon name="sparkle" size={sizes.icon.md} color={colors.text.brand} />
      <Text variant="sm" style={styles.text}>
        {text}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: spacing[2.5],
    paddingVertical: spacing[3],
    paddingHorizontal: spacing[3.5],
    borderRadius: radii.tile,
  },
  text: {
    flex: 1,
  },
})
