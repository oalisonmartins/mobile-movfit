import { router } from "expo-router"
import { Scale, Utensils } from "lucide-react-native"
import { capitalize } from "@/utils/capitalize"
import { formatAsFullDate } from "@/utils/dates/format-as-full-date"
import { getGreetingByHour } from "@/utils/dates/get-greeting-by-hour"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { getFirstName } from "@/utils/get-first-name"
import { Button } from "../Button"
import { PageHeader } from "../Layout"

type Props = {
  locale: string
  userName: string
}

export const DashboardHeader = ({ locale, userName }: Props) => {
  return (
    <PageHeader
      eyebrow={capitalize(formatAsFullDate(nowInTimezone(), locale))}
      title={`${getGreetingByHour()}, ${getFirstName(userName)}`}
      actions={
        <>
          <Button
            label="Registrar peso"
            icon={Scale}
            variant="outline"
            size="sm"
            onPress={() => router.navigate("/weight")}
          />

          <Button
            label="Registrar refeição"
            icon={Utensils}
            variant="glow"
            size="sm"
            onPress={() => router.navigate("/diet")}
          />
        </>
      }
    />
  )
}
