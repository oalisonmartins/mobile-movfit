import { Redirect } from "expo-router"

// "Mais" não é uma tela: o slot da dock abre o MoreSheet. Rota mantida só para o Tabs.
export default function MoreScreen() {
  return <Redirect href="/" />
}
