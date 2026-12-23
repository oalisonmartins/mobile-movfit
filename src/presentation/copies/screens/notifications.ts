import type { AppNotification } from "@/application/contracts/notification"

const NOTIFICATIONS_COPY = {
  title: "Notificações",
  settings: "Ajustar lembretes",
  today: "Hoje",
  yesterday: "Ontem",
  footer: "Avisos mais antigos que 30 dias são apagados.",
  emptyTitle: "Nenhum aviso por aqui",
  emptyDescription:
    "Lembretes de água, refeições, pesagem, treino e ajustes da sua meta aparecem nesta tela.",
  trayError: "Não foi possível remover a notificação da bandeja",
  updateError: "Não foi possível atualizar suas notificações",
  unread: "não lida",
  titles: {
    weight: "Hora de se pesar",
    hydration: "Hora de beber água",
    workout: "Treino",
    target: "Ajuste sugerido na sua meta",
    meal: "Hora de registrar a refeição",
    summary: "Resumo da semana",
  } satisfies Record<AppNotification["type"], string>,
} as const

export { NOTIFICATIONS_COPY }
