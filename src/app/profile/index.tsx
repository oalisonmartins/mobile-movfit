import useProfileOverview from "@/presentation/hooks/screens/use-profile-overview"
import { ProfileScreen } from "@/presentation/screens/profile"

const ProfileContainer = () => {
  const profileOverview = useProfileOverview()

  return <ProfileScreen {...profileOverview} />
}

export default ProfileContainer
