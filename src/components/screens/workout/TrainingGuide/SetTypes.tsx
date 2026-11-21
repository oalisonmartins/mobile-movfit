import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Icon } from "@/components/common/Icon"
import { Text } from "@/components/common/Text"
import { SetTypeBadge } from "@/components/screens/workout/SetTypeBadge"
import { DEFAULT_SET_TYPE_OPTIONS } from "@/constants/set-types"
import { fonts, sizes, spacing } from "@/constants/theme"
import { TRAINING_GUIDE_COPY } from "@/copies/screens/training-guide"

const { setTypes: COPY } = TRAINING_GUIDE_COPY

const ROW_MIN_HEIGHT = 38
const WORKING_SET_CODE = "1"

export const SetTypes = () => {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <View>
      {DEFAULT_SET_TYPE_OPTIONS.map(option => {
        const isCounted = option.category !== "preparation"
        const status = isCounted ? COPY.counted : COPY.reference
        const statusColor = isCounted
          ? colors.text.secondary
          : colors.text.muted

        return (
          <View
            key={option.id}
            accessible
            accessibilityLabel={`${option.label}, ${status}`}
            style={styles.row}
          >
            <SetTypeBadge
              typeId={option.id}
              label={option.shortLabel || WORKING_SET_CODE}
              size="sm"
            />
            <Text variant="sm" style={styles.label}>
              {option.label}
            </Text>
            <View style={styles.status}>
              <Icon
                name={isCounted ? "trend" : "eye"}
                size={sizes.icon.xs}
                color={statusColor}
              />
              <Text
                variant="caption"
                color={statusColor}
                style={styles.statusText}
              >
                {status}
              </Text>
            </View>
          </View>
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[2.5],
    minHeight: ROW_MIN_HEIGHT,
  },
  label: {
    flex: 1,
    fontFamily: fonts.bold,
  },
  status: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[1],
  },
  statusText: {
    fontFamily: fonts.bold,
  },
})
