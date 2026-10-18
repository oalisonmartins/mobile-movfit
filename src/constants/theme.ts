const lightPalette = {
  background: "#f6f6fd",
  card: "#ffffff",
  glass: "rgba(246,246,253,0.86)",
  scrim: "rgba(20,20,43,0.42)",
  ink: "#14142b",
  ink2: "#3a3a56",
  muted2: "#6f6f8d",
  placeholder: "#9a9ab4",
  onBrand: "#ffffff",
  line: "#ececf7",
  line2: "#e2e2f0",
  track: "#eef1f8",
  brand: "#5b45e0",
  brandHover: "#4a37c9",
  brandText: "#5b45e0",
  brandSoft: "#efecfe",
  brandTint: "#f3f1fe",
  brandInk: "#463c8f",
  brandDeep: "#2f2470",
  brandLilac: "#c9c0f7",
  brandGlow: "#7c62ff",
  brandGlowEnd: "#4b32d4",
  featured: "#efecfe",
  featuredTitle: "#14142b",
  featuredText: "#463c8f",
  featuredAccent: "#5b45e0",
  featuredLine: "#c9c0f7",
  featuredGhost: "rgba(91,69,224,0.08)",
  authFrom: "#efecfe",
  authTo: "#f6f6fd",
  authGlow: "rgba(124,98,255,0.22)",
  success: "#12b76a",
  successInk: "#067647",
  successSoft: "#e7f5ec",
  warning: "#f79009",
  warningInk: "#b54708",
  warningSoft: "#fff2e2",
  info: "#2e90fa",
  infoInk: "#175cb0",
  infoSoft: "#e8f2ff",
  pink: "#ec4899",
  pinkInk: "#ec4899",
  pinkSoft: "#fdecf4",
  danger: "#b42318",
  dangerInk: "#b42318",
  dangerSoft: "#fef3f2",
  dockSurface: "rgba(255,255,255,0.88)",
  shadow: "#14142b",
  chartGreen: "#12b76a",
  chartBlue: "#2e90fa",
  chartOrange: "#f79009",
  chartPink: "#ec4899",
}

export type Palette = typeof lightPalette

const darkPalette: Palette = {
  background: "#0d0b22",
  card: "#15122e",
  glass: "rgba(13,11,34,0.86)",
  scrim: "rgba(0,0,0,0.55)",
  ink: "#f2f1fb",
  ink2: "#cfcbe9",
  muted2: "#a19dc4",
  placeholder: "#6f6b95",
  onBrand: "#ffffff",
  line: "#262150",
  line2: "#302a5e",
  track: "#221d46",
  brand: "#6a52f2",
  brandHover: "#7c66ff",
  brandText: "#a897ff",
  brandSoft: "#251d58",
  brandTint: "#1e1849",
  brandInk: "#c9c0f7",
  brandDeep: "#c9c0f7",
  brandLilac: "#4a3f9a",
  brandGlow: "#7c62ff",
  brandGlowEnd: "#4b32d4",
  featured: "#110e2a",
  featuredTitle: "#ffffff",
  featuredText: "#bdb6e8",
  featuredAccent: "#9b86ff",
  featuredLine: "#3b3470",
  featuredGhost: "rgba(255,255,255,0.12)",
  authFrom: "#1b1640",
  authTo: "#110e2a",
  authGlow: "rgba(124,98,255,0.55)",
  success: "#34d399",
  successInk: "#6ee7b7",
  successSoft: "#0f2a20",
  warning: "#fbbf24",
  warningInk: "#fcd34d",
  warningSoft: "#2e220b",
  info: "#60a5fa",
  infoInk: "#93c5fd",
  infoSoft: "#0e2140",
  pink: "#f472b6",
  pinkInk: "#f9a8d4",
  pinkSoft: "#2e1226",
  danger: "#f87171",
  dangerInk: "#fca5a5",
  dangerSoft: "#2f1414",
  dockSurface: "rgba(21,18,46,0.88)",
  shadow: "#000000",
  // Séries de gráfico mais escuras que os tons de status: no fundo escuro, as cores claras
  // perdem distinção entre si (faixa de luminosidade OKLCH 0.48–0.67).
  chartGreen: "#067647",
  chartBlue: "#2e90fa",
  chartOrange: "#b54708",
  chartPink: "#ec4899",
}

export const gradients = {
  brand: ["#7c62ff", "#4b32d4"] as const,
  brandAngle: { start: { x: 0, y: 0 }, end: { x: 1, y: 1 } },
}

type Tone = { dot: string; ink: string; soft: string }

const tones = (p: Palette) =>
  ({
    brand: { dot: p.brand, ink: p.brandInk, soft: p.brandSoft },
    neutral: { dot: p.muted2, ink: p.ink2, soft: p.track },
    success: { dot: p.success, ink: p.successInk, soft: p.successSoft },
    warning: { dot: p.warning, ink: p.warningInk, soft: p.warningSoft },
    info: { dot: p.info, ink: p.infoInk, soft: p.infoSoft },
    pink: { dot: p.pink, ink: p.pinkInk, soft: p.pinkSoft },
    danger: { dot: p.danger, ink: p.dangerInk, soft: p.dangerSoft },
  }) satisfies Record<string, Tone>

export type ToneName = keyof ReturnType<typeof tones>

const text = (p: Palette) => ({
  primary: p.ink,
  secondary: p.ink2,
  muted: p.muted2,
  placeholder: p.placeholder,
  brand: p.brandText,
  onBrand: p.onBrand,
  link: p.brandText,
  linkPressed: p.brandHover,
  danger: p.danger,
})

const surface = (p: Palette) => ({
  background: p.background,
  card: p.card,
  subtle: p.background,
  glass: p.glass,
  scrim: p.scrim,
  border: p.line,
  borderStrong: p.line2,
  divider: p.line,
})

const dock = (p: Palette) => ({
  background: p.dockSurface,
  border: p.line,
  shadow: p.shadow,
  blurTint: p === darkPalette ? "dark" : "light",
  item: {
    icon: p.muted2,
    label: p.muted2,
    background: "transparent",
  },
  itemActive: {
    icon: p.brandText,
    label: p.brandText,
    background: p.brandTint,
  },
  center: {
    gradient: gradients.brand,
    icon: "#ffffff",
    ring: p.card,
    shadow: p.brandGlow,
    label: p.muted2,
    labelActive: p.brandText,
  },
})

const topbar = (p: Palette) => ({
  background: p.glass,
  avatarBackground: p.brandSoft,
  avatarText: p.brandText,
  greeting: p.muted2,
  name: p.ink,
  iconButton: { background: p.card, border: p.line, icon: p.ink2 },
  badge: { background: p.danger, text: "#ffffff", border: p.card },
})

const header = (p: Palette) => ({
  eyebrow: p.brandText,
  title: p.ink,
  subtitle: p.muted2,
  backButton: { background: p.card, border: p.line, icon: p.ink },
})

const button = (p: Palette) => ({
  primary: {
    background: p.brand,
    backgroundPressed: p.brandHover,
    text: "#ffffff",
    border: "transparent",
    shadow: p.brand,
  },
  outline: { background: p.card, backgroundPressed: p.track, text: p.ink, border: p.line2 },
  ghost: { background: "transparent", backgroundPressed: p.brandTint, text: p.brandText, border: "transparent" },
  destructive: { background: p.danger, backgroundPressed: p.danger, text: "#ffffff", border: "transparent" },
  glow: { gradient: gradients.brand, text: "#ffffff", shadow: p.brandGlow },
  success: { background: p.success, text: "#ffffff" },
  disabledOpacity: 0.5,
})

const input = (p: Palette) => ({
  background: p.card,
  backgroundSubtle: p.background,
  border: p.line2,
  borderFocus: p.brand,
  borderError: p.danger,
  text: p.ink,
  label: p.ink2,
  placeholder: p.placeholder,
  icon: p.muted2,
  unit: p.muted2,
  hint: p.muted2,
  error: p.danger,
  selection: p.brand,
})

const panel = (p: Palette) => ({
  background: p.card,
  border: p.line,
  title: p.ink,
  description: p.muted2,
  shadow: p.shadow,
  featured: {
    background: p.featured,
    title: p.featuredTitle,
    text: p.featuredText,
    accent: p.featuredAccent,
    border: p.featuredLine,
  },
})

const statCard = (p: Palette) => ({
  background: p.card,
  border: p.line,
  label: p.muted2,
  value: p.ink,
  unit: p.muted2,
  sub: p.muted2,
  deltaUp: { background: p.successSoft, text: p.successInk },
  deltaDown: { background: p.warningSoft, text: p.warningInk },
  spark: { calories: p.brand, protein: p.success, water: p.info, weight: p.pink },
})

const progress = (p: Palette) => ({
  track: p.track,
  fill: p.brand,
  macros: { calories: p.brand, protein: p.success, carbs: p.info, fat: p.warning },
  ring: { track: p.track, water: p.info, default: p.brand, text: p.ink, sub: p.muted2 },
  restTimer: { track: p.featuredLine, fill: p.featuredAccent, text: p.featuredTitle },
})

const segmented = (p: Palette) => ({
  background: p.track,
  item: p.muted2,
  activeBackground: p.card,
  activeText: p.ink,
  activeShadow: p.shadow,
})

const chip = (p: Palette) => ({
  ...tones(p),
  outline: { background: "transparent", border: p.line2, text: p.ink2 },
  toggle: {
    background: p.card,
    border: p.line2,
    text: p.ink,
    icon: p.ink,
    selectedBackground: p.brandTint,
    selectedBorder: p.brand,
    selectedText: p.brandText,
  },
})

const badge = (p: Palette) => ({
  ...tones(p),
  current: { background: p.brandSoft, text: p.brandInk },
  recommended: { gradient: gradients.brand, text: "#ffffff" },
})

const choice = (p: Palette) => ({
  background: p.card,
  border: p.line2,
  label: p.ink,
  description: p.muted2,
  selectedBackground: p.brandTint,
  selectedBorder: p.brand,
  selectedLabel: p.brandText,
  radioDot: p.brand,
  checkBackground: p.brand,
  checkIcon: "#ffffff",
  pill: { background: p.card, text: p.ink2, selectedBackground: p.brand, selectedText: "#ffffff" },
})

const switchColors = (p: Palette) => ({
  trackOff: p.line2,
  trackOn: p.brand,
  thumb: "#ffffff",
})

const infoNote = (p: Palette) => ({
  info: { background: p.infoSoft, text: p.infoInk, icon: p.infoInk },
  warning: { background: p.warningSoft, text: p.warningInk, icon: p.warningInk },
  success: { background: p.successSoft, text: p.successInk, icon: p.successInk },
})

const emptyState = (p: Palette) => ({
  background: p.card,
  border: p.line,
  title: p.ink,
  description: p.muted2,
  iconBox: tones(p),
  inline: { border: p.line2, text: p.muted2, icon: p.muted2 },
})

const skeleton = (p: Palette) => ({
  base: p.track,
  highlight: p.line2,
})

const sheet = (p: Palette) => ({
  background: p.card,
  handle: p.line2,
  scrim: p.scrim,
  title: p.ink,
  description: p.muted2,
  closeButton: { background: p.track, icon: p.ink2 },
})

const moreSheet = (p: Palette) => ({
  tile: { background: p.background, border: p.line, label: p.ink },
  items: {
    weight: { background: p.pinkSoft, icon: p.pink },
    measures: { background: p.successSoft, icon: p.success },
    preferences: { background: p.brandSoft, icon: p.brandText },
    plans: { background: p.warningSoft, icon: p.warning },
    settings: { background: p.infoSoft, icon: p.info },
    logout: { background: p.dangerSoft, icon: p.danger, label: p.danger },
  },
})

const toast = (p: Palette) => ({
  background: p.card,
  border: p.line,
  text: p.ink,
  success: { iconBackground: p.successSoft, icon: p.success },
  error: { iconBackground: p.dangerSoft, icon: p.danger },
  info: { iconBackground: p.infoSoft, icon: p.info },
})

const notification = (p: Palette) => ({
  itemBackground: p.background,
  itemBorder: p.line,
  title: p.ink,
  text: p.muted2,
  time: p.muted2,
  unreadDot: p.brand,
  types: {
    weight: { background: p.pinkSoft, icon: p.pink },
    water: { background: p.infoSoft, icon: p.info },
    workout: { background: p.brandSoft, icon: p.brandText },
  },
})

const chart = (p: Palette) => ({
  series: [p.brand, p.chartGreen, p.chartBlue, p.chartOrange, p.chartPink],
  grid: p.line,
  axis: p.muted2,
  pointer: p.muted2,
  area: { stroke: p.brand, fillFrom: p.brand, fillFromOpacity: 0.28, fillToOpacity: 0 },
  bar: { default: p.brand, goalReached: p.success, goalLine: p.info, goalLabel: p.infoInk },
  point: { ring: p.card },
  tooltip: { background: p.featured, border: p.featuredLine, title: p.featuredTitle, text: p.featuredText },
})

const auth = (p: Palette) => ({
  gradient: [p.authFrom, p.authTo] as const,
  glow: p.authGlow,
  eyebrow: p.featuredAccent,
  headline: p.featuredTitle,
  formBackground: p.card,
  formBorder: p.line,
  passwordRule: {
    ok: p.successInk,
    okIcon: p.success,
    pending: p.muted2,
    pendingIcon: p.placeholder,
    background: p.background,
  },
})

const onboarding = (p: Palette) => ({
  stepDone: p.brand,
  stepPending: p.line2,
  stepLabelDone: p.brandText,
  stepLabelPending: p.placeholder,
  footerBackground: p.glass,
  footerBorder: p.line,
  readyIcon: { background: p.successSoft, icon: p.success },
})

const workout = (p: Palette) => ({
  day: {
    background: p.card,
    border: p.line,
    text: p.ink,
    tag: p.brandText,
    selectedBackground: p.brand,
    selectedText: "#ffffff",
    selectedTag: "rgba(255,255,255,0.85)",
    restBackground: p.track,
    restText: p.muted2,
    todayDot: p.brand,
  },
  exercise: {
    indexBackground: p.brandTint,
    indexText: p.brandText,
    name: p.ink,
    meta: p.muted2,
    muscleBackground: p.track,
    muscleText: p.ink2,
  },
  rest: { background: p.track, icon: p.muted2 },
  streak: {
    background: p.featured,
    title: p.featuredTitle,
    text: p.featuredText,
    flameBackground: "rgba(247,144,9,0.16)",
    flame: p.warning,
    dayOn: p.featuredAccent,
    dayOff: p.featuredLine,
  },
  run: {
    set: { background: p.card, border: p.line2, text: p.ink, check: p.placeholder },
    setDone: {
      background: p.successSoft,
      border: "transparent",
      text: p.successInk,
      checkBackground: p.success,
      check: "#ffffff",
    },
    restPanel: {
      background: p.featured,
      text: p.featuredText,
      title: p.featuredTitle,
      ghostBorder: p.featuredLine,
      ghostBackground: p.featuredGhost,
    },
    progress: { track: p.track, fill: p.brand },
    imagePlaceholder: { stripeA: p.track, stripeB: p.card, labelBackground: p.card, label: p.muted2 },
  },
})

const meal = (p: Palette) => ({
  iconBackground: p.brandSoft,
  icon: p.brandText,
  kcalBackground: p.brandTint,
  kcalText: p.brandText,
  item: p.ink,
  itemMeta: p.muted2,
  divider: p.line,
  emptyBorder: p.line2,
  addText: p.brandText,
})

const water = (p: Palette) => ({
  ring: p.info,
  ringTrack: p.track,
  quickButton: { background: p.infoSoft, border: p.line2, text: p.infoInk },
  historyIcon: { background: p.infoSoft, icon: p.info },
  removeIcon: p.muted2,
})

const plan = (p: Palette) => ({
  default: {
    background: p.card,
    border: p.line,
    title: p.ink,
    text: p.muted2,
    check: p.success,
    buttonBackground: p.card,
    buttonBorder: p.line2,
    buttonText: p.ink,
  },
  current: {
    background: p.card,
    border: p.brand,
    title: p.ink,
    text: p.muted2,
    check: p.success,
    buttonBackground: p.track,
    buttonText: p.muted2,
  },
  recommended: {
    background: p.featured,
    border: p.featuredLine,
    title: p.featuredTitle,
    text: p.featuredText,
    check: p.featuredAccent,
    buttonGradient: gradients.brand,
    buttonText: "#ffffff",
  },
  discountBadge: { background: p.successSoft, text: p.successInk },
  faq: { question: p.ink, answer: p.muted2, chevron: p.muted2, divider: p.line },
})

const status = (p: Palette) => ({
  error: { iconBackground: p.dangerSoft, icon: p.danger },
  notFound: { code: p.brandText },
  activityIndicator: p.brand,
})

const buildColors = (p: Palette) => ({
  palette: p,
  tones: tones(p),
  text: text(p),
  surface: surface(p),
  dock: dock(p),
  topbar: topbar(p),
  header: header(p),
  button: button(p),
  input: input(p),
  panel: panel(p),
  statCard: statCard(p),
  progress: progress(p),
  segmented: segmented(p),
  chip: chip(p),
  badge: badge(p),
  choice: choice(p),
  switch: switchColors(p),
  infoNote: infoNote(p),
  emptyState: emptyState(p),
  skeleton: skeleton(p),
  sheet: sheet(p),
  moreSheet: moreSheet(p),
  toast: toast(p),
  notification: notification(p),
  chart: chart(p),
  auth: auth(p),
  onboarding: onboarding(p),
  workout: workout(p),
  meal: meal(p),
  water: water(p),
  plan: plan(p),
  status: status(p),
})

export type Colors = ReturnType<typeof buildColors>

export const colors: Record<"light" | "dark", Colors> = {
  light: buildColors(lightPalette),
  dark: buildColors(darkPalette),
}

export const fonts = {
  medium: "Inter_500Medium",
  semibold: "Inter_600SemiBold",
  bold: "Inter_700Bold",
  extrabold: "Inter_800ExtraBold",
  mono: "JetBrainsMono_500Medium",
} as const

export const fontSize = {
  "2xs": 11,
  xs: 12,
  sm: 13,
  base: 14,
  md: 15,
  lg: 16,
  xl: 19,
  "2xl": 24,
  "3xl": 30,
  "4xl": 32,
  "5xl": 44,
} as const

export const typography = {
  display: { fontFamily: fonts.extrabold, fontSize: 44, lineHeight: 48, letterSpacing: -1.3 },
  price: { fontFamily: fonts.extrabold, fontSize: 32, lineHeight: 36, letterSpacing: -0.8 },
  pageTitle: { fontFamily: fonts.extrabold, fontSize: 30, lineHeight: 34, letterSpacing: -0.75 },
  value: { fontFamily: fonts.extrabold, fontSize: 24, lineHeight: 28, letterSpacing: -0.5 },
  sectionTitle: { fontFamily: fonts.extrabold, fontSize: 19, lineHeight: 24, letterSpacing: -0.2 },
  panelTitle: { fontFamily: fonts.extrabold, fontSize: 16, lineHeight: 20, letterSpacing: -0.16 },
  bodyLg: { fontFamily: fonts.medium, fontSize: 15, lineHeight: 22 },
  bodyStrong: { fontFamily: fonts.bold, fontSize: 14, lineHeight: 20 },
  body: { fontFamily: fonts.medium, fontSize: 14, lineHeight: 20 },
  label: { fontFamily: fonts.bold, fontSize: 13, lineHeight: 18 },
  eyebrow: { fontFamily: fonts.bold, fontSize: 13, lineHeight: 18 },
  sm: { fontFamily: fonts.medium, fontSize: 13, lineHeight: 18 },
  captionStrong: { fontFamily: fonts.semibold, fontSize: 12, lineHeight: 16 },
  caption: { fontFamily: fonts.medium, fontSize: 12, lineHeight: 16 },
  micro: { fontFamily: fonts.semibold, fontSize: 11, lineHeight: 14 },
  dockLabel: { fontFamily: fonts.semibold, fontSize: 10.5, lineHeight: 13 },
  overline: {
    fontFamily: fonts.extrabold,
    fontSize: 11,
    lineHeight: 14,
    letterSpacing: 0.66,
    textTransform: "uppercase" as const,
  },
} as const

export const radii = {
  xs: 6,
  sm: 8,
  md: 10,
  lg: 12,
  xl: 16,
  "2xl": 20,
  "3xl": 26,
  "4xl": 32,
  full: 999,
} as const

export const spacing = {
  0: 0,
  0.5: 2,
  1: 4,
  1.5: 6,
  2: 8,
  2.5: 10,
  3: 12,
  3.5: 14,
  4: 16,
  5: 20,
  5.5: 22,
  6: 24,
  8: 32,
  10: 40,
} as const

export const sizes = {
  minTouch: 44,
  screen: { paddingX: 20, sectionGap: 16, contentBottomWithDock: 118, contentBottomWithFooter: 120 },
  panel: { padding: 20, gap: 14 },
  button: { sm: 36, default: 48, lg: 52, paddingX: { sm: 12, default: 18, lg: 20 } },
  iconButton: 44,
  input: { height: 48, paddingX: 14, textAreaMinHeight: 96 },
  icon: { xs: 14, sm: 16, md: 18, lg: 22, xl: 24 },
  avatar: 40,
  dock: {
    padding: 7,
    itemWidth: 68,
    itemHeight: 58,
    iconSize: 22,
    centerSize: 60,
    centerLift: 28,
    centerRing: 4,
    bottomOffset: 16,
    sideGutter: 12,
    pressedScale: 0.94,
    fadeHeight: 56,
  },
  topbar: { paddingLeft: 20, paddingRight: 14, paddingY: 8 },
  sheet: { handleWidth: 40, handleHeight: 5, paddingX: 20, maxHeightRatio: 0.88 },
  // Traço em ~14% do diâmetro: faixa usual de anéis de progresso (12–15%), legível sem engolir o conteúdo central.
  ring: {
    small: { diameter: 96, stroke: 14 },
    large: { diameter: 210, stroke: 28 },
  },
  donut: { diameter: 148 },
  progress: { height: 8, heightSm: 6 },
  switch: { width: 46, height: 26, thumb: 20 },
  emptyIcon: { box: 76, icon: 34, radius: 24 },
  skeleton: { line: 14, title: 30, card: 128 },
} as const

const buildShadows = (p: Palette, dark: boolean) => ({
  none: {},
  card: {
    shadowColor: p.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 16,
    shadowOpacity: dark ? 0.35 : 0.08,
    elevation: 2,
  },
  cardHover: {
    shadowColor: p.shadow,
    shadowOffset: { width: 0, height: 14 },
    shadowRadius: 24,
    shadowOpacity: dark ? 0.55 : 0.16,
    elevation: 8,
  },
  cta: {
    shadowColor: p.brand,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 10,
    shadowOpacity: dark ? 0.35 : 0.25,
    elevation: 6,
  },
  glow: {
    shadowColor: p.brandGlow,
    shadowOffset: { width: 0, height: 10 },
    shadowRadius: 15,
    shadowOpacity: dark ? 0.6 : 0.45,
    elevation: 10,
  },
})

export const shadows = {
  light: buildShadows(lightPalette, false),
  dark: buildShadows(darkPalette, true),
}

export const motion = {
  fast: 150,
  base: 180,
  slow: 200,
  sheet: 240,
  progress: 300,
  ring: 400,
  shimmer: 1600,
  toast: 2400,
  easeOut: [0.2, 0.8, 0.2, 1] as const,
  pressedScale: 0.98,
} as const

export const zIndex = { topbar: 20, dockFade: 25, footer: 30, dockSheet: 38, dock: 40, sheet: 60, toast: 80 } as const

const base = { gradients, fonts, fontSize, typography, radii, spacing, sizes, motion, zIndex }

export const lightTheme = { scheme: "light" as const, colors: colors.light, shadows: shadows.light, ...base }
export const darkTheme = { scheme: "dark" as const, colors: colors.dark, shadows: shadows.dark, ...base }

export type Theme = typeof lightTheme | typeof darkTheme
export type Scheme = Theme["scheme"]

export const theme = { light: lightTheme, dark: darkTheme }
export const getTheme = (scheme: Scheme): Theme => theme[scheme]

export default theme
