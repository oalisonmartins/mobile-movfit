const PRECISION_COPY = {
  title: "Metas mais precisas",
  back: "Voltar",
  intro:
    "Tudo aqui é opcional. Não sabe alguma coisa? Deixe como está e o app usa uma estimativa.",
  notInformed: "Não informado",
  improvesTarget: "deixa a meta mais certeira",
  unknown: "Não sei",
  noDate: "Sem data definida",
  save: "Salvar",
  saved: "Pronto. Suas metas foram recalculadas.",
  saveError: "Não foi possível salvar agora. Tente de novo.",
  sections: {
    body: "Corpo e objetivo",
    workout: "Treino",
    device: "Do seu celular",
    hydration: "Água",
    health: "Saúde",
  },
  healthFooter: "Dados sensíveis, guardados só com o seu consentimento.",
  fields: {
    bodyFatPercentage: {
      label: "Percentual de gordura",
      sheetDescription:
        "Se você fez bioimpedância ou avaliação física, use o valor dela.",
      inputLabel: "Percentual de gordura",
      unit: "%",
      placeholder: "Ex.: 22",
      invalid: "Use um valor entre 3 e 60%.",
    },
    weightChangePace: {
      label: "Ritmo para chegar na meta",
      sheetDescription: "Escolha como você prefere chegar no seu objetivo.",
    },
    targetDate: {
      label: "Data para chegar na meta",
      sheetDescription:
        "Com uma data, o app ajusta o ritmo para você chegar lá com segurança.",
      inputLabel: "Data",
      placeholder: "DD/MM/AAAA",
      invalid: "Use uma data futura, em até 2 anos.",
    },
    sweatLevel: {
      label: "Quanto você sua",
      sheetDescription: "Num treino de intensidade normal.",
    },
    trainingStyle: {
      label: "Tipo de treino",
      sheetDescription: "O que você mais faz na maior parte da semana.",
    },
    weeklyCardioMinutes: {
      label: "Cardio por semana",
      sheetDescription:
        "Caminhada, corrida, bike ou esportes, além dos treinos do plano.",
      inputLabel: "Minutos por semana",
      unit: "min",
      placeholder: "Ex.: 90",
      invalid: "Use um valor entre 0 e 1.500 minutos.",
    },
  },
  describeMinutes: (minutes: string) => {
    return `${minutes} min por semana`
  },
  describePace: (label: string, weeklyChange: string) => {
    return `${label} · cerca de ${weeklyChange} por semana`
  },
  health: {
    label: "Saúde e gestação",
    informed: "Informado",
  },
} as const

export { PRECISION_COPY }
