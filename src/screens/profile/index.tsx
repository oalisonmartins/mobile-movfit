import {
  Crown,
  KeyRound,
  Settings as SettingsIcon,
  Target,
} from "lucide-react-native"
import { StyleSheet } from "react-native"
import { BackHeader, Screen } from "@/components/common/Layout"
import { Settings } from "@/components/common/Settings"
import { ProCard } from "@/components/screens/profile/ProCard"
import { ProfileHero } from "@/components/screens/profile/ProfileHero"
import { ProfileStats } from "@/components/screens/profile/ProfileStats"
import { spacing } from "@/constants/theme"
import { PROFILE_COPY } from "@/copies/screens/profile"
import type { ProfileOverviewState } from "@/hooks/screens/use-profile-overview"

type Props = ProfileOverviewState

export const ProfileScreen = ({
  onBack,
  hero,
  stats,
  showProCard,
  onOpenSubscription,
  rows,
}: Props) => (
  <Screen
    withDock={false}
    contentStyle={styles.content}
    header={
      <BackHeader title="" onBack={onBack} backLabel={PROFILE_COPY.back} />
    }
  >
    <ProfileHero {...hero} />
    <ProfileStats items={stats} accessibilityLabel={PROFILE_COPY.stats.label} />
    {showProCard ? (
      <ProCard
        title={PROFILE_COPY.pro.title}
        description={PROFILE_COPY.pro.description}
        onPress={onOpenSubscription}
      />
    ) : null}
    <Settings.Section>
      <Settings.Row
        isFirst
        icon={Target}
        label={PROFILE_COPY.rows.preferences}
        value={rows.calories}
        onPress={rows.onOpenPreferences}
      />
      <Settings.Row
        icon={Crown}
        label={PROFILE_COPY.rows.subscription}
        value={rows.planName}
        onPress={onOpenSubscription}
      />
      <Settings.Row
        icon={SettingsIcon}
        label={PROFILE_COPY.rows.settings}
        onPress={rows.onOpenSettings}
      />
      <Settings.Row
        icon={KeyRound}
        label={PROFILE_COPY.rows.changePassword}
        onPress={rows.onOpenChangePassword}
      />
    </Settings.Section>
  </Screen>
)

const styles = StyleSheet.create({
  content: {
    paddingTop: spacing[2],
    gap: spacing[5],
  },
})
