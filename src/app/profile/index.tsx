import { useProfileOverview } from "@/presentation/hooks/screens/profile"
import { ProfileScreen } from "@/presentation/screens/profile/profile"

export default function ProfileContainer() {
  const profileOverview = useProfileOverview()
  return <ProfileScreen {...profileOverview} />
}
