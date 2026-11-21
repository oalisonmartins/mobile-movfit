import { Globe, Languages, Ruler } from "lucide-react-native"
import { useState } from "react"
import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Icon } from "@/components/common/Icon"
import { Settings } from "@/components/common/Settings"
import { Text } from "@/components/common/Text"
import { LANGUAGE_OPTIONS } from "@/constants/labels"
import { UNIT_SYSTEM_OPTIONS } from "@/constants/options"
import { radii, sizes, spacing } from "@/constants/theme"
import { DEFAULT_UNIT_SYSTEM } from "@/constants/units"
import { ONBOARDING_ROUTINE_COPY } from "@/copies/screens/onboarding"
import type { UnitSystem } from "@/enums/profile"
import { describeTimezone } from "@/utils/dates/describe-timezone"
import { getTimezoneOptions } from "@/utils/dates/get-timezone-options"

const TIMEZONE_OPTIONS = getTimezoneOptions()
const REGION_ICON_SIZE = 20

type Props = {
  timezone: string
  locale: string
  unitSystem: UnitSystem | undefined
  onTimezoneChange: (timezone: string) => void
  onLocaleChange: (locale: string) => void
  onUnitSystemChange: (unitSystem: UnitSystem) => void
}

export const RegionCard = ({
  timezone,
  locale,
  unitSystem,
  onTimezoneChange,
  onLocaleChange,
  onUnitSystemChange,
}: Props) => {
  const {
    theme: { colors, motion },
  } = useUnistyles()
  const [isExpanded, setIsExpanded] = useState(false)
  const regionColors = colors.onboarding.region
  const languageLabel =
    LANGUAGE_OPTIONS.find(option => option.value === locale)?.label ?? locale
  const summary = `${languageLabel} · ${describeTimezone(timezone, locale)}`

  return (
    <View style={styles.container}>
      <View style={[styles.card, { backgroundColor: regionColors.background }]}>
        <Icon name="globe" size={REGION_ICON_SIZE} color={regionColors.icon} />
        <View style={styles.texts}>
          <Text variant="bodyStrong">{summary}</Text>
          <Text variant="caption" tone="muted">
            {ONBOARDING_ROUTINE_COPY.regionHint}
          </Text>
        </View>
        <Pressable
          onPress={() => setIsExpanded(current => !current)}
          accessibilityRole="button"
          accessibilityLabel={
            isExpanded
              ? ONBOARDING_ROUTINE_COPY.closeAccessibilityLabel
              : ONBOARDING_ROUTINE_COPY.changeAccessibilityLabel
          }
          accessibilityState={{ expanded: isExpanded }}
          style={({ pressed }) => [
            styles.action,
            { opacity: pressed ? motion.pressedOpacity : 1 },
          ]}
        >
          <Text variant="bodyStrong" tone="brand">
            {isExpanded
              ? ONBOARDING_ROUTINE_COPY.close
              : ONBOARDING_ROUTINE_COPY.change}
          </Text>
        </Pressable>
      </View>

      {isExpanded ? (
        <Settings.Section>
          <Settings.SelectRow
            isFirst
            isSearchable
            icon={Globe}
            tone="info"
            label={ONBOARDING_ROUTINE_COPY.timezone}
            sheetTitle={ONBOARDING_ROUTINE_COPY.timezoneSheetTitle}
            options={TIMEZONE_OPTIONS}
            value={timezone}
            onChange={onTimezoneChange}
          />
          <Settings.SelectRow
            icon={Languages}
            tone="brand"
            label={ONBOARDING_ROUTINE_COPY.language}
            options={[...LANGUAGE_OPTIONS]}
            value={locale}
            onChange={onLocaleChange}
          />
          <Settings.SelectRow
            icon={Ruler}
            tone="pink"
            label={ONBOARDING_ROUTINE_COPY.unitSystem}
            options={UNIT_SYSTEM_OPTIONS}
            value={unitSystem ?? DEFAULT_UNIT_SYSTEM}
            onChange={onUnitSystemChange}
          />
        </Settings.Section>
      ) : null}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: spacing[2],
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[3],
    paddingVertical: spacing[1],
    paddingRight: spacing[1],
    paddingLeft: spacing[3.5],
    borderRadius: radii.tile,
  },
  texts: {
    flex: 1,
  },
  action: {
    height: sizes.minTouch,
    paddingHorizontal: spacing[3],
    justifyContent: "center",
  },
})
