import AsyncStorage from "@react-native-async-storage/async-storage"
import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"

/* Preferências locais de UI/notificações.
   TODO(api): não há endpoint de configurações de notificação nem de lembrete de pesagem. */

export const NOTIFICATION_OPTIONS = [
  { id: "workout", label: "Lembrete de treino", description: "Avisa no horário do seu treino programado" },
  { id: "water", label: "Lembrete de hidratação", description: "Alerta se você estiver atrasado na meta de água" },
  { id: "meals", label: "Lembrete de refeições", description: "Avisa nos horários das suas refeições" },
  { id: "weekly", label: "Resumo semanal", description: "Um balanço de treino, dieta e peso a cada domingo" },
] as const

export type NotificationOptionId = (typeof NOTIFICATION_OPTIONS)[number]["id"]

export interface WeightReminder {
  enabled: boolean
  /** 0 = segunda … 6 = domingo */
  days: number[]
  time: string
}

interface PreferencesState {
  notifications: Record<NotificationOptionId, boolean>
  weightReminder: WeightReminder
  setNotifications: (n: Record<NotificationOptionId, boolean>) => void
  setWeightReminder: (r: WeightReminder) => void
}

export const usePreferences = create<PreferencesState>()(
  persist(
    set => ({
      notifications: { workout: true, water: true, meals: false, weekly: true },
      weightReminder: { enabled: false, days: [0], time: "07:00" },
      setNotifications: notifications => set({ notifications }),
      setWeightReminder: weightReminder => set({ weightReminder }),
    }),
    { name: "movfit:preferences", storage: createJSONStorage(() => AsyncStorage) },
  ),
)
