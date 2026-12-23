const SOCIAL_SIGN_IN_COPY = {
  apple: "Continuar com Apple",
  google: "Continuar com Google",
  divider: "ou com e-mail",
  genericError: "Não foi possível entrar agora. Tente novamente.",
  errorWithCode: (code: string) => {
    return `Não foi possível entrar agora. Tente novamente. (código ${code})`
  },
  playServicesUnavailable:
    "O Google Play Services não está disponível ou precisa ser atualizado.",
  googleMisconfigured:
    "O login com Google está indisponível nesta versão do app. (código 10)",
  networkError: "Sem conexão com a internet. Verifique e tente novamente.",
  inProgress: "Já existe um login em andamento.",
} as const

export { SOCIAL_SIGN_IN_COPY }
