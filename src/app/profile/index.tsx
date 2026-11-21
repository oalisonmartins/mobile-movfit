import { router } from "expo-router"
import { Crown, Settings as SettingsIcon, Target } from "lucide-react-native"
import { BackHeader, Screen } from "@/components/common/Layout"
import { Settings } from "@/components/common/Settings"
import { PROFILE_COPY } from "@/copies/screens/profile"

const ProfileContainer = () => {
  return (
    <Screen
      header={<BackHeader title={PROFILE_COPY.title} onBack={router.back} />}
    >
      <Settings.Section>
        <Settings.Row
          isFirst
          icon={Target}
          label={PROFILE_COPY.rows.preferences}
          onPress={() => router.push("/profile/preferences")}
        />
        <Settings.Row
          icon={Crown}
          label={PROFILE_COPY.rows.subscription}
          onPress={() => router.push("/profile/subscription")}
        />
        <Settings.Row
          icon={SettingsIcon}
          label={PROFILE_COPY.rows.settings}
          onPress={() => router.push("/profile/settings")}
        />
      </Settings.Section>
    </Screen>
  )
}

export default ProfileContainer
