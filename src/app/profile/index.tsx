import useProfileOverview from "@/hooks/useProfileOverview"
import { ProfileScreen } from "@/screens/profile"

const ProfileContainer = () => {
  const profileOverview = useProfileOverview()

  return <ProfileScreen {...profileOverview} />
}

export default ProfileContainer
