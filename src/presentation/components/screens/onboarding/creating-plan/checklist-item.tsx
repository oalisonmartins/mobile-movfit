import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  CHECK_SIZE,
  CHECK_STROKE_WIDTH,
  ITEM_MIN_HEIGHT,
  SPINNER_BORDER_WIDTH,
  STATUS_SIZE,
} from "@/presentation/constants/onboarding/creating-plan"
import { Icon } from "@/shared/components/icon"
import { Text } from "@/shared/components/text"
import { radii, spacing } from "@/shared/theme"

interface ChecklistItemProps {
  title: string
  description: string
  isDone: boolean
}

export function ChecklistItem({
  title,
  description,
  isDone,
}: ChecklistItemProps) {
  const {
    theme: { colors },
  } = useUnistyles()
  const creatingColors = colors.onboarding.creating

  return (
    <View accessible style={styles.item}>
      {isDone ? (
        <View
          style={[
            styles.status,
            { backgroundColor: creatingColors.doneBackground },
          ]}
        >
          <Icon
            name="check"
            size={CHECK_SIZE}
            color={creatingColors.doneIcon}
            strokeWidth={CHECK_STROKE_WIDTH}
          />
        </View>
      ) : (
        <View
          style={[
            styles.status,
            styles.spinner,
            {
              borderColor: creatingColors.spinnerTrack,
              borderTopColor: creatingColors.spinnerArc,
            },
          ]}
        />
      )}

      <View style={styles.texts}>
        <Text variant="bodyStrong">{title}</Text>

        <Text variant="sm" tone="muted">
          {description}
        </Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  item: {
    minHeight: ITEM_MIN_HEIGHT,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[3.5],
  },
  status: {
    width: STATUS_SIZE,
    height: STATUS_SIZE,
    borderRadius: radii.full,
    alignItems: "center",
    justifyContent: "center",
  },
  spinner: {
    borderWidth: SPINNER_BORDER_WIDTH,
  },
  texts: {
    flex: 1,
  },
})
