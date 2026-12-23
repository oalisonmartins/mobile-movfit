import { Globe, Languages, Ruler } from "lucide-react-native"
import { useState } from "react"
import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import type { UnitSystem } from "@/application/adapters/profile"
import { DEFAULT_UNIT_SYSTEM } from "@/application/adapters/units"
import { describeTimezone } from "@/application/helpers/dates/describe-timezone"
import { LANGUAGE_OPTIONS } from "@/presentation/constants/labels"
import {
  REGION_ICON_SIZE,
  TIMEZONE_OPTIONS,
} from "@/presentation/constants/onboarding/routine-step"
import { UNIT_SYSTEM_OPTIONS } from "@/presentation/constants/options"
import { ONBOARDING_ROUTINE_COPY } from "@/presentation/copies/screens/onboarding"
import { Icon } from "@/shared/components/icon"
import { SelectRow } from "@/shared/components/settings/select-row"
import { SettingsSection } from "@/shared/components/settings/settings-section"
import { Text } from "@/shared/components/text"
import { radii, sizes, spacing } from "@/shared/theme"

interface RegionCardProps {
  timezone: string
  locale: string
  unitSystem: UnitSystem | undefined
  onTimezoneChange: (timezone: string) => void
  onLocaleChange: (locale: string) => void
  onUnitSystemChange: (unitSystem: UnitSystem) => void
}

export function RegionCard({
  timezone,
  locale,
  unitSystem,
  onTimezoneChange,
  onLocaleChange,
  onUnitSystemChange,
}: RegionCardProps) {
  const {
    theme: { colors, motion },
  } = useUnistyles()
  const [isExpanded, setIsExpanded] = useState(false)
  const regionColors = colors.onboarding.region
  const languageLabel =
    LANGUAGE_OPTIONS.find(option => {
      return option.value === locale
    })?.label ?? locale
  const summary = `${languageLabel} · ${describeTimezone(timezone, locale)}`

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Icon name="globe" size={REGION_ICON_SIZE} color={regionColors.icon} />

        <View style={styles.texts}>
          <Text variant="bodyStrong">{summary}</Text>

          <Text variant="caption" tone="muted">
            {ONBOARDING_ROUTINE_COPY.regionHint}
          </Text>
        </View>

        <Pressable
          onPress={() => {
            setIsExpanded(current => {
              return !current
            })
          }}
          accessibilityRole="button"
          accessibilityLabel={
            isExpanded
              ? ONBOARDING_ROUTINE_COPY.closeAccessibilityLabel
              : ONBOARDING_ROUTINE_COPY.changeAccessibilityLabel
          }
          accessibilityState={{ expanded: isExpanded }}
          style={({ pressed }) => {
            return [
              styles.action,
              { opacity: pressed ? motion.pressedOpacity : 1 },
            ]
          }}
        >
          <Text variant="bodyStrong" tone="brand">
            {isExpanded
              ? ONBOARDING_ROUTINE_COPY.close
              : ONBOARDING_ROUTINE_COPY.change}
          </Text>
        </Pressable>
      </View>

      {isExpanded && (
        <SettingsSection>
          <SelectRow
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

          <SelectRow
            icon={Languages}
            tone="brand"
            label={ONBOARDING_ROUTINE_COPY.language}
            options={[...LANGUAGE_OPTIONS]}
            value={locale}
            onChange={onLocaleChange}
          />

          <SelectRow
            icon={Ruler}
            tone="pink"
            label={ONBOARDING_ROUTINE_COPY.unitSystem}
            options={UNIT_SYSTEM_OPTIONS}
            value={unitSystem ?? DEFAULT_UNIT_SYSTEM}
            onChange={onUnitSystemChange}
          />
        </SettingsSection>
      )}
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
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
      backgroundColor: theme.colors.onboarding.region.background,
    },
    texts: {
      flex: 1,
    },
    action: {
      height: sizes.minTouch,
      paddingHorizontal: spacing[3],
      justifyContent: "center",
    },
  }
})
