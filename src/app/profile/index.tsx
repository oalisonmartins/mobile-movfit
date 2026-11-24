import useProfileOverview from "@/hooks/screens/use-profile-overview"
import { ProfileScreen } from "@/screens/profile"

const ProfileContainer = () => {
  const profileOverview = useProfileOverview()

  return <ProfileScreen {...profileOverview} />
}

export default ProfileContainer
