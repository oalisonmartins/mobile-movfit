import {
  Crown,
  KeyRound,
  Settings as SettingsIcon,
  Target,
} from "lucide-react-native"
import { StyleSheet } from "react-native"
import { ProfileHero } from "@/presentation/components/screens/profile/profile-hero"
import { ProfileStats } from "@/presentation/components/screens/profile/profile-stats"
import { PROFILE_COPY } from "@/presentation/copies/screens/profile"
import { UseProfileOverviewReturn } from "@/presentation/hooks/screens/profile/use-profile-overview"
import { BackHeader, Screen } from "@/shared/components/layout"
import { SettingsRow } from "@/shared/components/settings/settings-row"
import { SettingsSection } from "@/shared/components/settings/settings-section"
import { spacing } from "@/shared/theme"

interface ProfileScreenProps extends UseProfileOverviewReturn {}

export function ProfileScreen({
  onBack,
  hero,
  stats,
  onOpenSubscription,
  rows,
}: ProfileScreenProps) {
  return (
    <Screen
      hasDock={false}
      contentStyle={styles.content}
      header={
        <BackHeader title="" onBack={onBack} backLabel={PROFILE_COPY.back} />
      }
    >
      <ProfileHero hero={hero} />

      <ProfileStats
        stats={stats}
        accessibilityLabel={PROFILE_COPY.stats.label}
      />

      <SettingsSection>
        <SettingsRow
          isFirst
          icon={Target}
          label={PROFILE_COPY.rows.preferences}
          value={rows.calories}
          onPress={rows.onOpenPreferences}
        />

        <SettingsRow
          icon={Crown}
          label={PROFILE_COPY.rows.subscription}
          value={rows.planName}
          onPress={onOpenSubscription}
        />

        <SettingsRow
          icon={SettingsIcon}
          label={PROFILE_COPY.rows.settings}
          onPress={rows.onOpenSettings}
        />

        <SettingsRow
          icon={KeyRound}
          label={PROFILE_COPY.rows.changePassword}
          onPress={rows.onOpenChangePassword}
        />
      </SettingsSection>
    </Screen>
  )
}

const styles = StyleSheet.create({
  content: {
    paddingTop: spacing[2],
    gap: spacing[5],
  },
})
