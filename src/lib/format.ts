// Formatação pt-BR e datas no fuso do usuário (Intl).

const LOCALE = "pt-BR"

const deviceTimezone = () => {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || "America/Sao_Paulo"
  } catch {
    return "America/Sao_Paulo"
  }
}

// Fuso usado pelo app. Atualizado quando o perfil do usuário é carregado.
let timezone = deviceTimezone()
export const setTimezone = (tz: string) => {
  timezone = tz
}
export const getTimezone = () => timezone
export const getDeviceTimezone = deviceTimezone

/* ───────────── Números ───────────── */

export const formatNumber = (value: number, maximumFractionDigits = 0) =>
  new Intl.NumberFormat(LOCALE, { maximumFractionDigits }).format(value)

export const formatDecimal = (value: number, fractionDigits = 1) =>
  new Intl.NumberFormat(LOCALE, {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(value)

export const formatKg = (value: number, fractionDigits = 1) => `${formatDecimal(value, fractionDigits)} kg`
export const formatCm = (value: number, fractionDigits = 1) => `${formatDecimal(value, fractionDigits)} cm`
export const formatGrams = (value: number) => `${formatNumber(value)} g`
export const formatMl = (value: number) => `${formatNumber(value)} ml`
export const formatKcal = (value: number) => `${formatNumber(value)} kcal`
export const formatCurrency = (value: number) =>
  new Intl.NumberFormat(LOCALE, { style: "currency", currency: "BRL" }).format(value)

export const formatSigned = (value: number, unit: string, fractionDigits = 1) => {
  const abs = formatDecimal(Math.abs(value), fractionDigits)
  if (value === 0) return `${abs} ${unit}`
  return `${value < 0 ? "−" : "+"}${abs} ${unit}`
}

/** "68,4" → 68.4 */
export const parseDecimal = (value: string) => Number(value.replace(/\./g, "").replace(",", "."))

export const initials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map(part => part.charAt(0).toUpperCase())
    .join("")

export const firstName = (name: string) => name.trim().split(/\s+/)[0] ?? ""

/* ───────────── Datas (dia da API = "YYYY-MM-DD") ───────────── */

/** Dia (YYYY-MM-DD) de uma data no fuso do usuário */
export const toApiDay = (date: Date = new Date(), tz = timezone) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit" }).format(date)

export const todayApiDay = () => toApiDay(new Date())

/** Soma dias a um dia da API */
export const addDays = (day: string, amount: number) => {
  const d = new Date(`${day.slice(0, 10)}T12:00:00Z`)
  d.setUTCDate(d.getUTCDate() + amount)
  return d.toISOString().slice(0, 10)
}

/** Date (meio-dia UTC) de um dia da API — seguro para formatar com timeZone UTC */
const dayToDate = (day: string) => new Date(`${day.slice(0, 10)}T12:00:00Z`)

export const formatDay = (day: string, options: Intl.DateTimeFormatOptions = { day: "2-digit", month: "2-digit" }) =>
  new Intl.DateTimeFormat(LOCALE, { ...options, timeZone: "UTC" }).format(dayToDate(day))

/** "sábado, 11 de outubro" */
export const formatLongToday = () =>
  new Intl.DateTimeFormat(LOCALE, { weekday: "long", day: "numeric", month: "long", timeZone: timezone }).format(
    new Date(),
  )

export const formatTime = (iso: string | Date) =>
  new Intl.DateTimeFormat(LOCALE, { hour: "2-digit", minute: "2-digit", timeZone: timezone }).format(
    typeof iso === "string" ? new Date(iso) : iso,
  )

export const currentHour = () =>
  Number(new Intl.DateTimeFormat("en-US", { hour: "numeric", hourCycle: "h23", timeZone: timezone }).format(new Date()))

export const greetingByHour = () => {
  const h = currentHour()
  if (h >= 6 && h <= 11) return "Bom dia"
  if (h >= 12 && h <= 17) return "Boa tarde"
  return "Boa noite"
}

/** Segunda=0 … Domingo=6 no fuso do usuário */
export const weekDayIndex = (date: Date = new Date()) => {
  const name = new Intl.DateTimeFormat("en-US", { weekday: "long", timeZone: timezone }).format(date)
  return ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].indexOf(name)
}

export const formatRelative = (iso: string) => {
  const date = new Date(iso)
  const minutes = Math.floor((Date.now() - date.getTime()) / 60000)
  if (minutes < 1) return "agora"
  if (minutes < 60) return `há ${minutes} min`
  if (toApiDay(date) === todayApiDay()) return `há ${Math.floor(minutes / 60)} h`
  if (toApiDay(date) === addDays(todayApiDay(), -1)) return `Ontem às ${formatTime(date)}`
  return `${formatDay(toApiDay(date), { day: "2-digit", month: "2-digit", year: "numeric" })} às ${formatTime(date)}`
}

/* ───────────── Tempo ───────────── */

/** 27000 → "07:30" */
export const secondsToClock = (seconds: number) => {
  const h = Math.floor(seconds / 3600)
  const m = Math.floor((seconds % 3600) / 60)
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`
}

/** "07:30" → 27000 */
export const clockToSeconds = (clock: string) => {
  const [h = "0", m = "0"] = clock.split(":")
  return Number(h) * 3600 + Number(m) * 60
}

/** 3900 → "1h 05min" */
export const secondsToDuration = (seconds: number) => {
  const h = Math.floor(seconds / 3600)
  const m = Math.round((seconds % 3600) / 60)
  if (!h) return `${m} min`
  return `${h}h ${String(m).padStart(2, "0")}min`
}

/** 95 → "1:35" */
export const formatTimer = (seconds: number) => {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${m}:${String(s).padStart(2, "0")}`
}
