import { formatDurationFromSeconds } from "@/shared/helpers/dates/format-duration-from-seconds"

export const REMINDERS_COPY = {
  workout: {
    describeTitle: (workoutName: string) => {
      return `Hoje é dia de treino: ${workoutName}`
    },
    describeBody: (estimatedDurationInSeconds: number) => {
      return estimatedDurationInSeconds > 0
        ? `Leva cerca de ${formatDurationFromSeconds(estimatedDurationInSeconds)}. Comece quando estiver pronto.`
        : "Comece quando estiver pronto."
    },
  },
  hydration: {
    title: "Você está abaixo do ritmo da sua meta de água",
    body: "Beba um copo agora e registre no Movfit.",
  },
  meal: {
    describeTitle: (mealName: string) => {
      return `${mealName}: hora de registrar o que você comeu`
    },
    body: "Registrar na hora deixa suas calorias e macros mais precisas.",
    defaultNames: {
      breakfast: "Café da manhã",
      lunch: "Almoço",
      snack: "Lanche da tarde",
      dinner: "Jantar",
    },
  },
  weeklySummary: {
    title: "Seu resumo da semana está pronto",
    body: "Veja como foram seus treinos, sua dieta e seu peso.",
  },
  scheduleError: "Não foi possível agendar seus lembretes",
  permissionDenied:
    "Permita as notificações do Movfit para receber os lembretes",
  openSettings: "Abrir ajustes",
} as const
