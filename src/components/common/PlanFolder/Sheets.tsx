import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Icon } from "@/components/common/Icon"
import { Text } from "@/components/common/Text"
import { spacing } from "@/constants/theme"
import {
  FOLDER_DIMENSIONS,
  type PlanFolderPalette,
  type PlanFolderSheet,
  type PlanFolderSize,
} from "./types"

const SHEET_STAGGER = 4

type Props = {
  sheets: PlanFolderSheet[]
  size: PlanFolderSize
  palette: PlanFolderPalette
}

export const Sheets = ({ sheets, size, palette }: Props) => {
  const {
    theme: { shadows },
  } = useUnistyles()
  const dimensions = FOLDER_DIMENSIONS[size]
  const visibleSheets = sheets.slice(0, dimensions.maxSheets)
  const middlePosition = (visibleSheets.length - 1) / 2

  return visibleSheets.map((sheet, position) => (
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
  ))
}

const styles = StyleSheet.create({
  sheet: {
    position: "absolute",
    alignItems: "center",
  },
})
