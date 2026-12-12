import type { BodyweightVariation } from "@/domain/types/progression"

export const bodyweightVariationsMock: Record<string, BodyweightVariation> = {
  "flexão de braço": {
    harder: "Flexão declinada",
    easier: "Flexão com joelhos apoiados",
  },
  "barra fixa": { harder: null, easier: "Barra fixa com elástico" },
  "mergulho no banco": {
    harder: "Mergulho nas paralelas",
    easier: "Mergulho no banco com joelhos flexionados",
  },
  prancha: {
    harder: "Prancha com elevação de perna",
    easier: "Prancha com joelhos apoiados",
  },
  "abdominal infra": {
    harder: "Elevação de pernas na barra",
    easier: "Abdominal infra com joelhos flexionados",
  },
  "hiperextensão lombar": { harder: null, easier: null },
}
