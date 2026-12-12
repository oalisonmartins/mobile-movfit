import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { DEFAULT_SET_TYPE_OPTIONS } from "@/constants/set-types"
import { fonts, sizes, spacing } from "@/constants/theme"
import {
  ROW_MIN_HEIGHT,
  WORKING_SET_CODE,
} from "@/constants/workout/workout-guide"
import { SetTypeBadge } from "@/presentation/components/screens/workout/set-type-badge"
import { Icon } from "@/presentation/components/shared/icon"
import { Text } from "@/presentation/components/shared/text"
import { WORKOUT_GUIDE_COPY } from "@/presentation/copies/screens/workout-guide"

const { setTypes: COPY } = WORKOUT_GUIDE_COPY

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
