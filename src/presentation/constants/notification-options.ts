import type { ReminderKind } from "@/application/contracts/reminder"

export const NOTIFICATION_OPTIONS = [
  {
    id: "workout",
    label: "Lembrete de treino",
    description: "Avisa no horário do seu treino programado",
  },
  {
    id: "hydration",
    label: "Lembrete de hidratação",
    description: "Alerta se você estiver atrasado na meta de água",
  },
  {
    id: "meals",
    label: "Lembrete de refeições",
    description: "Avisa nos horários das suas refeições",
  },
  {
    id: "weekly",
    label: "Resumo semanal",
    description: "Um balanço de treino, dieta e peso a cada domingo",
  },
] as const satisfies readonly {
  id: ReminderKind
  label: string
  description: string
}[]
