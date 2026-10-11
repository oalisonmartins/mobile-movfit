import { formatMl } from "./format"

export const describeWaterRemaining = (consumed: number, target: number) => {
  if (target <= 0) return "Registre sua água ao longo do dia."
  if (consumed >= target) return "Meta batida! Continue se hidratando ao longo do dia. 💧"
  return `Faltam ${formatMl(target - consumed)} para a meta de hoje. Beba um copo a cada hora.`
}
