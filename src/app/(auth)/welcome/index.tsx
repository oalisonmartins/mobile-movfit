import useWelcome from "@/hooks/useWelcome"
import { WelcomeScreen } from "@/screens/welcome"

const WelcomeContainer = () => {
  const welcome = useWelcome()

  return <WelcomeScreen {...welcome} />
}

export default WelcomeContainer
