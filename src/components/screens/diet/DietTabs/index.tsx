import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { fonts, radii, spacing } from "@/constants/theme"
import { DIET_COPY } from "@/copies/screens/diet"

const TAB_HEIGHT = 36
const TAB_FONT_SIZE = 14

export type DietTab = "today" | "recipes"

const TABS: DietTab[] = ["today", "recipes"]

type Props = {
  selectedTab: DietTab
  onChange: (tab: DietTab) => void
}

export const DietTabs = ({ selectedTab, onChange }: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const { tabs } = colors.diet

  return (
    <View
      accessibilityRole="tablist"
      accessibilityLabel={DIET_COPY.tabs.label}
      style={[styles.container, { backgroundColor: tabs.background }]}
    >
      {TABS.map(tab => {
        const isSelected = tab === selectedTab

        return (
          <Pressable
            key={tab}
            onPress={() => onChange(tab)}
            accessibilityRole="tab"
            accessibilityState={{ selected: isSelected }}
            style={[
              styles.tab,
              isSelected && { backgroundColor: tabs.selectedBackground },
            ]}
          >
            <Text
              style={isSelected ? styles.selectedLabel : styles.label}
              color={isSelected ? tabs.selectedText : tabs.text}
            >
              {DIET_COPY.tabs[tab]}
            </Text>
          </Pressable>
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    padding: spacing[1],
    borderRadius: radii.full,
  },
  tab: {
    flex: 1,
    height: TAB_HEIGHT,
    borderRadius: radii.full,
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    fontFamily: fonts.bold,
    fontSize: TAB_FONT_SIZE,
  },
  selectedLabel: {
    fontFamily: fonts.extrabold,
    fontSize: TAB_FONT_SIZE,
  },
})
