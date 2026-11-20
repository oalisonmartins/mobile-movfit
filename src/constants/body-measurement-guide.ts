import type { BodyMeasurementSite } from "@/enums/body-measurement"

export const MEASUREMENT_INTERVAL_DAYS = 14

export const BODY_MEASUREMENT_GENERAL_TIPS = [
  "Meça de manhã, antes de comer e de treinar.",
  "Fita firme na pele, sem apertar, logo depois de soltar o ar.",
  "Sempre no mesmo ponto do corpo e do mesmo lado.",
] as const

export const BODY_MEASUREMENT_SITE_TIPS: Record<BodyMeasurementSite, string> = {
  NECK: "Logo abaixo do pomo de Adão, com a fita reta.",
  CHEST: "Na linha dos mamilos, com os braços soltos ao lado do corpo.",
  BACK: "Na altura das axilas, passando pela parte mais larga das costas.",
  SHOULDERS: "Na parte mais larga dos ombros, com os braços soltos.",
  BICEPS: "No ponto mais grosso do braço, sempre relaxado ou sempre contraído.",
  TRICEPS:
    "No meio do braço, entre o ombro e o cotovelo, com o braço relaxado.",
  FOREARMS: "No ponto mais grosso, logo abaixo do cotovelo, com a mão aberta.",
  ABDOMEN: "Na altura do umbigo, sem encolher a barriga.",
  WAIST: "Na parte mais fina do tronco, entre as costelas e o umbigo.",
  HIPS: "Na parte mais larga do quadril, com os pés juntos.",
  CORE: "Um pouco abaixo do umbigo, sem encolher a barriga.",
  GLUTES: "Na parte mais saliente do bumbum, com os pés juntos.",
  QUADRICEPS:
    "No meio da coxa, entre a virilha e o joelho, com a perna relaxada.",
  HAMSTRINGS: "No ponto mais grosso da coxa, logo abaixo do bumbum.",
  CALVES: "No ponto mais grosso da panturrilha, em pé.",
  LOWER_BACK: "Na altura da lombar, logo acima do quadril.",
}
