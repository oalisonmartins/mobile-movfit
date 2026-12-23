import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { Icon } from "@/shared/components/icon"
import { Text } from "@/shared/components/text"
import {
  FOLDER_DIMENSIONS,
  SHEET_STAGGER,
} from "@/shared/constants/plan-folder"
import { spacing } from "@/shared/theme"
import {
  type PlanFolderPalette,
  type PlanFolderSheet,
  type PlanFolderSize,
} from "@/shared/types/plan-folder"

interface SheetsProps {
  sheets: PlanFolderSheet[]
  size: PlanFolderSize
  palette: PlanFolderPalette
}

export function Sheets({ sheets, size, palette }: SheetsProps) {
  const {
    theme: { shadows },
  } = useUnistyles()
  const dimensions = FOLDER_DIMENSIONS[size]
  const visibleSheets = sheets.slice(0, dimensions.maxSheets)
  const middlePosition = (visibleSheets.length - 1) / 2

  return visibleSheets.map((sheet, position) => {
    return (
      <View
        key={sheet.id}
        style={[
          styles.sheet,
          dimensions.hasSheetShadow && shadows.card,
          {
            top: dimensions.sheetTop + (position % 2) * SHEET_STAGGER,
            left: dimensions.sheetLeft + position * dimensions.sheetStep,
            width: dimensions.sheetWidth,
            height: dimensions.sheetHeight,
            paddingTop: size === "lg" ? spacing[2.5] : spacing[1.5],
            borderRadius: dimensions.sheetRadius,
            backgroundColor: palette.sheet,
            transform: [
              {
                rotate: `${(position - middlePosition) * dimensions.sheetTilt}deg`,
              },
            ],
          },
        ]}
      >
        {sheet.kind === "letter" ? (
          <Text
            variant="panelTitle"
            color={palette.sheetText}
            style={{ fontSize: dimensions.sheetFontSize }}
          >
            {sheet.value}
          </Text>
        ) : (
          <Icon
            name={sheet.name}
            size={dimensions.sheetFontSize}
            color={palette.sheetText}
          />
        )}
      </View>
    )
  })
}

const styles = StyleSheet.create({
  sheet: {
    position: "absolute",
    alignItems: "center",
  },
})
