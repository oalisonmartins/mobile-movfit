import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  ACTIVE_CHECK_STROKE_WIDTH,
  COMPACT_VALUE_LINE_HEIGHT,
  FOLDER_DIMENSIONS,
} from "@/constants/plan-folder"
import { fontSize, spacing } from "@/constants/theme"
import {
  type PlanFolderPalette,
  type PlanFolderSize,
} from "@/domain/types/plan-folder"
import { Icon } from "@/presentation/components/shared/icon"
import { MacroSplitBar } from "@/presentation/components/shared/macro-split-bar"
import { Text } from "@/presentation/components/shared/text"
import type { MacroGrams } from "@/utils/nutrition/get-macro-calorie-shares/types"

interface FrontProps {
  size: PlanFolderSize
  palette: PlanFolderPalette
  name: string
  meta: string
  value?: string
  macroGrams?: MacroGrams
  activeLabel?: string
}

export const Front = ({
  size,
  palette,
  name,
  meta,
  value,
  macroGrams,
  activeLabel,
}: FrontProps) => {
  const {
    theme: { shadows, sizes },
  } = useUnistyles()
  const dimensions = FOLDER_DIMENSIONS[size]
  const isLarge = size === "lg"

  return (
    <View
      style={[
        styles.front,
        shadows[dimensions.frontShadow],
        {
          height: dimensions.frontHeight,
          paddingVertical: isLarge ? spacing[3.5] : spacing[2.5],
          paddingHorizontal: isLarge ? spacing[4] : spacing[3],
          gap: isLarge ? spacing[1.5] : spacing[1],
          borderRadius: dimensions.radius,
          backgroundColor: palette.front,
          borderTopWidth: 1,
          borderTopColor: palette.frontLine,
        },
      ]}
    >
      <View style={styles.nameRow}>
        <Text
          variant="panelTitle"
          numberOfLines={1}
          style={[
            styles.name,
            { fontSize: isLarge ? fontSize.xl : fontSize.base },
          ]}
        >
          {name}
        </Text>

        {!!activeLabel && (
          <View style={styles.activeBadge}>
            <Icon
              name="check"
              size={sizes.icon.xs}
              color={palette.accent}
              strokeWidth={ACTIVE_CHECK_STROKE_WIDTH}
            />

            <Text variant="captionStrong" color={palette.accent}>
              {activeLabel}
            </Text>
          </View>
        )}
      </View>

      {!!value && (
        <Text
          variant="value"
          style={{
            fontSize: isLarge ? fontSize["2xl"] : fontSize.lg,
            lineHeight: isLarge ? undefined : COMPACT_VALUE_LINE_HEIGHT,
            fontVariant: ["tabular-nums"],
          }}
        >
          {value}
        </Text>
      )}

      {!!macroGrams && <MacroSplitBar macroGrams={macroGrams} />}

      <Text
        variant={isLarge ? "sm" : "micro"}
        color={palette.meta}
        numberOfLines={1}
      >
        {meta}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  front: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "flex-end",
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[1.5],
  },
  name: {
    flex: 1,
  },
  activeBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[1],
  },
})
