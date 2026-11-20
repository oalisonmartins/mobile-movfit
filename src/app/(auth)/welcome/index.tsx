import { useSafeAreaInsets } from "react-native-safe-area-context"
import { WelcomeScreen } from "@/screens/welcome"

const WelcomeContainer = () => {
  const safeAreaInsets = useSafeAreaInsets()

  return <WelcomeScreen safeAreaInsets={safeAreaInsets} />
}

export default WelcomeContainer
