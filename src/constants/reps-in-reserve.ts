export interface RepsInReserveLevel {
  value: number
  shortLabel: string
  label: string
  description: string
  isRecommended: boolean
}

export const REPS_IN_RESERVE_LEVELS: RepsInReserveLevel[] = [
  {
    value: 0,
    shortLabel: "0",
    label: "Falha",
    description: "Não sairia nenhuma repetição a mais",
    isRecommended: false,
  },
  {
    value: 1,
    shortLabel: "1",
    label: "Muito difícil",
    description: "Sairia só mais uma",
    isRecommended: true,
  },
  {
    value: 2,
    shortLabel: "2",
    label: "Difícil",
    description: "Sairiam mais duas",
    isRecommended: true,
  },
  {
    value: 3,
    shortLabel: "3",
    label: "Moderado",
    description: "Sairiam mais três",
    isRecommended: true,
  },
  {
    value: 4,
    shortLabel: "4+",
    label: "Leve",
    description: "Bom para aquecer e treinar a técnica",
    isRecommended: false,
  },
]
