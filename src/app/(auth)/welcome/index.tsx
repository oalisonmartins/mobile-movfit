import useWelcome from "@/hooks/screens/use-welcome"
import { WelcomeScreen } from "@/screens/welcome"

const WelcomeContainer = () => {
  const welcome = useWelcome()

  return <WelcomeScreen {...welcome} />
}

export default WelcomeContainer
