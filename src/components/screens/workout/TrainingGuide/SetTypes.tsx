import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { DEFAULT_SET_TYPE_OPTIONS } from "@/constants/set-types"
import { getSetTypeColor } from "@/utils/workouts/sessions/get-set-type-color"

const WORKING_SET_CODE = "1"

export const SetTypes = () => {
  const {
    theme: { colors, radii, spacing },
  } = useUnistyles()

  return (
    <View style={[styles.list, { gap: spacing[1.5] }]}>
      {DEFAULT_SET_TYPE_OPTIONS.map(option => {
        const isCounted = option.category === "working"

        return (
          <View
            key={option.id}
            accessible
            accessibilityLabel={`${option.label}. ${isCounted ? "Conta na progressão" : "Só para consulta"}`}
            style={[
              styles.item,
              {
                gap: spacing[1.5],
                paddingVertical: spacing[1],
                paddingHorizontal: spacing[2.5],
                borderRadius: radii.full,
                backgroundColor: isCounted
                  ? colors.tones.success.soft
                  : colors.surface.subtle,
              },
            ]}
          >
            <Text
              variant="captionStrong"
              color={getSetTypeColor(colors, option.id)}
            >
              {option.shortLabel || WORKING_SET_CODE}
            </Text>
            <Text
              variant="caption"
              color={
                isCounted ? colors.tones.success.ink : colors.text.secondary
              }
            >
              {option.label}
            </Text>
          </View>
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  list: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
  },
})
