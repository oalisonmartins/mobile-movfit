const SETTINGS_COPY = {
  title: "Configurações",
  back: "Voltar",
  appearance: "Aparência",
  themeLabel: "Tema",
  themes: {
    light: "Claro",
    dark: "Escuro",
    system: "Sistema",
  },
  units: "Unidades",
  language: "Idioma",
  timezone: "Fuso horário",
  timezoneSheet: "Escolha seu fuso horário",
  reminders: "Lembretes",
  notificationsBlocked: {
    label: "Notificações bloqueadas",
    description:
      "Toque para permitir nos ajustes do sistema e receber os lembretes.",
  },
  reminderLabels: {
    workout: "Treino",
    hydration: "Água",
    meals: "Refeições",
    weekly: "Resumo da semana",
  },
  exportData: "Exportar meus dados",
  exportDialogTitle: "Exportar dados do Movfit",
  exportReady: "Seus dados foram exportados.",
  signout: "Sair da conta",
  deleteAccount: "Excluir conta",
  describeVersion: (version: string) => {
    return `Movfit ${version}`
  },
  saved: "Configuração salva",
  signoutSheet: {
    title: "Sair da sua conta?",
    description:
      "Você precisará entrar novamente com seu e-mail e senha para acessar o Movfit.",
    confirm: "Sair",
  },
  deleteSheet: {
    title: "Excluir sua conta?",
    description:
      "Todos os seus dados, como treinos, dieta, peso e medidas, serão apagados. Essa ação não pode ser desfeita.",
    confirm: "Excluir definitivamente",
    done: "Conta excluída",
  },
} as const

export { SETTINGS_COPY }
