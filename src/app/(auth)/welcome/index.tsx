import useWelcome from "@/presentation/hooks/screens/use-welcome"
import { WelcomeScreen } from "@/presentation/screens/welcome"

const WelcomeContainer = () => {
  const welcome = useWelcome()

  return <WelcomeScreen {...welcome} />
}

export default WelcomeContainer
