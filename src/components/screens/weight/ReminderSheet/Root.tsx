import { ReactNode, useEffect, useState } from "react"
import { toast } from "sonner-native"
import { BottomSheet } from "@/components/common/BottomSheet"
import { useWeightReminder } from "@/stores/weight-reminder"
import { isValidClock } from "@/utils/dates/is-valid-clock"
import { requestNotificationPermission } from "@/utils/notifications/request-notification-permission"
import { WeightReminderSheetContext } from "./context"

type Props = {
  isVisible: boolean
  closeSheet: () => void
  children: ReactNode
}

export const Root = ({ isVisible, closeSheet, children }: Props) => {
  const { config, setConfig } = useWeightReminder()

  const [remindersConfig, setRemindersConfig] = useState(config)
  const [remindersTime, setRemindersTime] = useState(
    maskTime(remindersConfig.allowedTimeInSeconds),
  )

  useEffect(() => {
    if (isVisible) setRemindersConfig(config)
  }, [isVisible, config])

  const timeError =
    remindersConfig.isAllowed && !isValidClock(remindersTime)
      ? "Horário inválido"
      : undefined

  const submit = async () => {
    if (timeError) return

    const isNotificationsAllowed = await requestNotificationPermission()

    if (remindersConfig.isAllowed && !isNotificationsAllowed) {
      toast.error("Permita as notificações do Movfit para receber o lembrete")
      return
    }

    setConfig({
      ...remindersConfig,
      allowedTimeInSeconds: timeToSeconds(remindersTime),
    })

    toast.success(
      remindersConfig.isAllowed
        ? "Lembrete de pesagem salvo"
        : "Lembrete desativado",
    )

    closeSheet()
  }

  const toggleReminderPermission = (isAllowed: boolean) => {
    setRemindersConfig(config => ({ ...config, isAllowed }))
  }

  return (
    <WeightReminderSheetContext
      value={{
        remindersConfig,
        setRemindersConfig,
        remindersTime,
        setRemindersTime,
        timeError,
        toggleReminderPermission,
        submit,
      }}
    >
      <BottomSheet
        visible={isVisible}
        onClose={closeSheet}
        title="Lembrete de pesagem"
        description="Escolha os dias e o horário para lembrarmos você."
      >
        {children}
      </BottomSheet>
    </WeightReminderSheetContext>
  )
}

const maskTime = (timeInSeconds: number) => {
  const hours = Math.floor(timeInSeconds / 3600)
  const minutes = Math.floor((timeInSeconds % 3600) / 60)

  const time = `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`

  return time
}

const timeToSeconds = (time: string): number => {
  const [hours, minutes] = time.split(":").map(Number)

  return hours * 3600 + minutes * 60
}
