import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { fonts } from "@/constants/theme"
import { getSetTypeBackground } from "@/utils/workouts/sessions/get-set-type-background"
import { getSetTypeColor } from "@/utils/workouts/sessions/get-set-type-color"

const DIMENSIONS = { sm: 26, md: 28, lg: 32 } as const
const BADGE_RADIUS = 9

type Props = {
  typeId: string
  label: string
  size?: keyof typeof DIMENSIONS
}

export const SetTypeBadge = ({ typeId, label, size = "md" }: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const dimension = DIMENSIONS[size]

  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[
        styles.badge,
        {
          width: dimension,
          height: dimension,
          backgroundColor: getSetTypeBackground(colors, typeId),
        },
      ]}
    >
      <Text
        variant="label"
        color={getSetTypeColor(colors, typeId)}
        style={styles.label}
      >
        {label}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  badge: {
    flexShrink: 0,
    borderRadius: BADGE_RADIUS,
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    fontFamily: fonts.extrabold,
  },
})
