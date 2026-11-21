import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Icon } from "@/components/common/Icon"
import { Text } from "@/components/common/Text"
import { radii, spacing } from "@/constants/theme"

const STATUS_SIZE = 28
const CHECK_SIZE = 15
const CHECK_STROKE_WIDTH = 3
const SPINNER_BORDER_WIDTH = 3
const ITEM_MIN_HEIGHT = 56

type Props = {
  title: string
  description: string
  isDone: boolean
}

export const ChecklistItem = ({ title, description, isDone }: Props) => {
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
