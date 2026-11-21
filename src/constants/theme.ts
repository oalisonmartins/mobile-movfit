import { mixColors } from "@/utils/colors/mix-colors"
import { withAlpha } from "@/utils/colors/with-alpha"

const lightPalette = {
  background: "#f8f7fc",
  card: "#ffffff",
  glass: "rgba(248,247,252,0.86)",
  scrim: "rgba(40,40,51,0.45)",
  ink: "#2c2b34",
  ink2: "#46454e",
  muted2: "#5d5d66",
  placeholder: "#66656d",
  onBrand: "#ffffff",
  line: "#c6c5cf",
  line2: "#8e8d98",
  track: "#e6e5ed",
  shimmer: "#c7c6d0",
  brand: "#6a2cf0",
  brandBar: "#6a2cf0",
  brandHover: "#5824cd",
  brandText: "#6039cf",
  brandSoft: "#dad5fe",
  brandTint: "#ebe8fc",
  brandInk: "#451ea6",
  brandDeep: "#331a7b",
  brandLilac: "#bcb2ff",
  brandGlow: "#7240f5",
  brandGlowEnd: "#5824cd",
  featured: "#d3cdff",
  featuredTitle: "#2c2b34",
  featuredText: "#451ea6",
  featuredAccent: "#6a2cf0",
  featuredLine: "#7a5fe9",
  featuredTrack: "#b3a8fc",
  featuredGhost: "rgba(106,44,240,0.08)",
  success: "#0ea053",
  successInk: "#006e35",
  successSoft: "#e8f8eb",
  successStrong: "#008542",
  warning: "#ca8400",
  warningInk: "#7d5000",
  warningSoft: "#fdf1e2",
  warningStrong: "#976200",
  info: "#0095b7",
  infoInk: "#00657e",
  infoSoft: "#e2f7ff",
  pink: "#c14f9c",
  pinkInk: "#89386f",
  pinkSoft: "#ffedf7",
  danger: "#c63c3e",
  dangerInk: "#963635",
  dangerSoft: "#ffeeed",
  dangerStrong: "#ba3e3e",
  dangerHover: "#9a3938",
  dockSurface: "rgba(251,251,254,0.9)",
  headerGlow: "#6a2cf0",
  headerGlowOpacity: 0.08,
  headerFadeStart: 1,
  headerFadeMiddle: 0.6,
  shadow: "#1a1a26",
  chartGreen: "#00aa56",
  chartBlue: "#00a0c5",
  chartOrange: "#935a00",
  chartPink: "#b02a83",
}

export type Palette = typeof lightPalette

const darkPalette: Palette = {
  background: "#12111e",
  card: "#1a1a26",
  glass: "rgba(18,17,30,0.86)",
  scrim: "rgba(10,7,31,0.62)",
  ink: "#e0dfea",
  ink2: "#bfbfca",
  muted2: "#9f9ea9",
  placeholder: "#95959f",
  onBrand: "#ffffff",
  line: "#41414c",
  line2: "#676673",
  track: "#2c2c39",
  shimmer: "#41404c",
  brand: "#7240f5",
  brandBar: "#8b6fff",
  brandHover: "#5824cd",
  brandText: "#ada0ff",
  brandSoft: "#352b6c",
  brandTint: "#292451",
  brandInk: "#bcb2ff",
  brandDeep: "#bcb2ff",
  brandLilac: "#451ea6",
  brandGlow: "#7240f5",
  brandGlowEnd: "#451ea6",
  featured: "#3d2c84",
  featuredTitle: "#ffffff",
  featuredText: "#bcb2ff",
  featuredAccent: "#ada0ff",
  featuredLine: "#857ad1",
  featuredTrack: "#594f9c",
  featuredGhost: "rgba(255,255,255,0.1)",
  success: "#6ed08c",
  successInk: "#b3e6bf",
  successSoft: "#122d1a",
  successStrong: "#008542",
  warning: "#fbb961",
  warningInk: "#f7d0a1",
  warningSoft: "#342208",
  warningStrong: "#976200",
  info: "#4cc8ee",
  infoInk: "#a0e3fb",
  infoSoft: "#022b37",
  pink: "#f293d0",
  pinkInk: "#fbc5e5",
  pinkSoft: "#361c2c",
  danger: "#ff958f",
  dangerInk: "#ffc8c3",
  dangerSoft: "#3a1c1a",
  dangerStrong: "#b64242",
  dangerHover: "#963d3b",
  dockSurface: "rgba(26,26,38,0.9)",
  headerGlow: "#7240f5",
  headerGlowOpacity: 0.1,
  headerFadeStart: 0.9,
  headerFadeMiddle: 0.35,
  shadow: "#000000",
  chartGreen: "#56dc85",
  chartBlue: "#2ecaf5",
  chartOrange: "#bf7600",
  chartPink: "#c64998",
}

const brandAngle = { start: { x: 0, y: 0 }, end: { x: 1, y: 1 } } as const

const brandGradient = (p: Palette) => ({
  brand: [p.brandGlow, p.brandGlowEnd] as [string, string],
  brandAngle,
  wordmark: (p === darkPalette
    ? [p.brandInk, p.brandGlow]
    : [p.brandGlow, p.brandDeep]) as [string, string],
})

export const gradients = brandGradient(lightPalette)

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
  border: p.track,
  shadow: p.shadow,
  blurTint: p === darkPalette ? "dark" : "light",
  item: {
    icon: p.muted2,
    background: "transparent",
  },
  itemActive: {
    icon: p.brandText,
    background: p.brandTint,
  },
})

const topbar = (p: Palette) => ({
  avatarBackground: p.brandSoft,
  avatarText: p.brandText,
  avatarRing: p.background,
  glow: withAlpha(p.headerGlow, p.headerGlowOpacity),
  glowEnd: withAlpha(p.headerGlow, 0),
  fade: { start: p.headerFadeStart, middle: p.headerFadeMiddle },
  summary: p.brandText,
  date: p.muted2,
  greeting: p.ink,
  actions: { background: p.card, border: p.line },
  iconButton: { background: p.card, border: p.line, icon: p.ink2 },
  badge: { background: p.dangerStrong, text: "#ffffff", border: p.card },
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
  },
  outline: {
    background: p.card,
    backgroundPressed: p.track,
    text: p.ink,
    border: p.line2,
  },
  ghost: {
    background: "transparent",
    backgroundPressed: p.brandTint,
    text: p.brandText,
    border: "transparent",
  },
  destructive: {
    background: p.dangerStrong,
    backgroundPressed: p.dangerHover,
    text: "#ffffff",
    border: "transparent",
  },
  quiet: {
    background: "transparent",
    backgroundPressed: p.track,
    text: p.ink,
    border: "transparent",
  },
  destructiveQuiet: {
    background: "transparent",
    backgroundPressed: p.dangerSoft,
    text: p.danger,
    border: "transparent",
  },
  featured: {
    background: p.featuredGhost,
    backgroundPressed: p.featuredTrack,
    text: p.featuredTitle,
    border: "transparent",
  },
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
  error: p.dangerInk,
  errorIcon: p.danger,
  selection: p.brand,
})

const panel = (p: Palette) => ({
  background: p.card,
  border: p.line,
  title: p.ink,
  description: p.muted2,
  shadow: p.shadow,
  link: { icon: p.muted2, pressed: p.track },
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
  spark: {
    calories: p.brandBar,
    protein: p.success,
    water: p.info,
    weight: p.pink,
  },
})

const progress = (p: Palette) => ({
  track: p.track,
  fill: p.brandBar,
  macros: {
    calories: p.brandBar,
    protein: p.success,
    carbs: p.info,
    fat: p.warning,
  },
  ring: {
    track: p.track,
    water: p.info,
    default: p.brandBar,
    text: p.ink,
    sub: p.muted2,
  },
  restTimer: {
    track: p.featuredTrack,
    fill: p.featuredAccent,
    text: p.featuredTitle,
  },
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
  choice: {
    border: p.line2,
    text: p.ink2,
    selectedBackground: p.brandTint,
    selectedBorder: p.brand,
    selectedText: p.ink,
    selectedIcon: p.brandText,
    disabledBorder: p.track,
    disabledText: p.line2,
  },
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
  pill: {
    background: p.card,
    text: p.ink2,
    selectedBackground: p.brand,
    selectedText: "#ffffff",
  },
})

const disabled = (p: Palette) => ({
  background: p.track,
  text: p.muted2,
  border: p.line,
  icon: p.muted2,
})

const switchColors = (p: Palette) => ({
  trackOff: p.line2,
  trackOn: p.brand,
  thumb: "#ffffff",
})

const infoNote = (p: Palette) => ({
  info: { background: p.infoSoft, text: p.infoInk, icon: p.infoInk },
  warning: {
    background: p.warningSoft,
    text: p.warningInk,
    icon: p.warningInk,
  },
  success: {
    background: p.successSoft,
    text: p.successInk,
    icon: p.successInk,
  },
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
  base: withAlpha(p.track, 0.45),
  highlight: p.track,
})

const sheet = (p: Palette) => ({
  background: p.card,
  handle: p.line2,
  scrim: p.scrim,
  title: p.ink,
  description: p.ink2,
  closeButton: { background: p.track, icon: p.ink2 },
})

const toast = (p: Palette) => ({
  background: p === darkPalette ? p.track : p.card,
  border: p.line,
  text: p.ink,
  success: { iconBackground: p.brandSoft, icon: p.brandText },
  error: { iconBackground: p.dangerSoft, icon: p.danger },
  info: { iconBackground: p.infoSoft, icon: p.infoInk },
  warning: { iconBackground: p.warningSoft, icon: p.warning },
  action: { background: p.brandSoft, text: p.brandText },
})

const notification = (p: Palette) => ({
  itemBackground: p.background,
  itemBorder: p.line,
  title: p.ink,
  text: p.muted2,
  time: p.muted2,
  unreadDot: p.brandBar,
  cardBackground: p.card,
  unreadCardBackground: withAlpha(p.brandSoft, 0.45),
  types: {
    weight: { background: p.pinkSoft, icon: p.pink },
    water: { background: p.infoSoft, icon: p.info },
    workout: { background: p.brandSoft, icon: p.brandText },
  },
})

const chart = (p: Palette) => ({
  series: [p.brandBar, p.chartGreen, p.chartBlue, p.chartOrange, p.chartPink],
  grid: p.line,
  axis: p.muted2,
  pointer: p.muted2,
  area: {
    stroke: p.brandBar,
    fillFrom: p.brandBar,
    fillFromOpacity: 0.28,
    fillToOpacity: 0,
  },
  bar: {
    default: p.brandBar,
    goalReached: p.success,
    goalLine: p.info,
    goalLabel: p.infoInk,
  },
  idealRange: {
    band: withAlpha(p.ink, 0.05),
    track: withAlpha(p.track, 0.5),
    fill: p.brandBar,
    contextFill: withAlpha(p.brandBar, 0.28),
    reached: p.success,
    reachedValue: p.successInk,
    label: p.ink2,
    emptyLabel: p.line2,
    scale: p.muted2,
  },
  point: { ring: p.card },
  tooltip: {
    background: p.featured,
    border: p.featuredLine,
    title: p.featuredTitle,
    text: p.featuredText,
  },
  radar: {
    area: p.brandBar,
    fillOpacity: p === darkPalette ? 0.32 : 0.28,
    grid: p.track,
    outerRing: p.line,
    label: p.ink,
    value: p.brandText,
    zeroLabel: p.muted2,
    vertexRing: p.card,
    activeVertex: "#ffffff",
    activeVertexRing: p.brand,
    goalReachedLabel: p.success,
  },
  radarSticker: {
    area: p.brandText,
    fillOpacity: 0.4,
    grid: withAlpha(p.onBrand, 0.22),
    outerRing: withAlpha(p.onBrand, 0.45),
    label: p.onBrand,
    value: p.onBrand,
    zeroLabel: withAlpha(p.onBrand, 0.6),
    vertexRing: "transparent",
    activeVertex: "#ffffff",
    activeVertexRing: p.brandText,
    goalReachedLabel: p.onBrand,
  },
})

const shareCard = (p: Palette) => ({
  background: p.background,
  surface: p.card,
  border: p.line,
  title: p.ink,
  text: p.ink,
  muted: p.muted2,
  accent: p.brandText,
  divider: p.track,
  stage: {
    solid: p.card,
    border: p.line,
    tinted: p.track,
    stripeA: p.track,
    stripeB: p.card,
    hint: withAlpha(p.onBrand, 0.7),
  },
  dots: { active: p.brandBar, inactive: p.line },
  destination: { background: p.card, border: p.line, icon: p.ink },
  sticker: {
    title: p.onBrand,
    text: p.onBrand,
    muted: withAlpha(p.onBrand, 0.75),
    accent: p.brandText,
    divider: withAlpha(p.onBrand, 0.3),
    textShadow: withAlpha(p.shadow, 0.45),
  },
})

const auth = (p: Palette) => ({
  panel: { background: p.card, border: p.line },
  social: {
    apple: {
      background: p === darkPalette ? "#ffffff" : "#000000",
      text: p === darkPalette ? "#000000" : "#ffffff",
    },
    google: { background: p.card, border: p.line2, text: p.ink },
  },
  passwordRule: {
    ok: p.successInk,
    okIcon: p.success,
    pending: p.muted2,
    pendingIcon: p.placeholder,
  },
  headerIcon: { background: p.brandSoft, icon: p.brandText },
  result: {
    brand: { background: p.brandSoft, icon: p.brandInk },
    warning: { background: p.warningSoft, icon: p.warning },
  },
  sentEmail: { background: p.card, icon: p.muted2 },
  divider: { line: p.track, text: p.muted2 },
})

const today = (p: Palette) => ({
  bellDot: p.danger,
  bellDotRing: p.background,
  goalTrack: p.track,
  agendaDivider: p.track,
  doneBackground: p.successStrong,
  doneIcon: "#ffffff",
})

const onboarding = (p: Palette) => ({
  stepDone: p.brand,
  stepPending: p.track,
  activityMeter: { filled: p.ink2, selectedFilled: p.brandText, empty: p.line },
  region: { background: p.card, icon: p.muted2 },
  creating: {
    ringTrack: p.track,
    ringArc: p.brandBar,
    halo: p.brandGlow,
    doneBackground: p.brand,
    doneIcon: "#ffffff",
    spinnerTrack: p.brandSoft,
    spinnerArc: p.brandText,
  },
  summary: { halo: p.brandGlow, divider: p.track },
})

const workout = (p: Palette) => ({
  guide: {
    step: p.brandText,
    idealCell: p.track,
    cell: mixColors(p.card, p.track, 0.4),
    idealText: p.ink,
    text: p.muted2,
    idealMark: p.line2,
    progressionBackground: p.background,
    bar: p.line,
    topBar: p.brandBar,
    increment: p.brandText,
  },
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
    todayDot: p.brandBar,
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
  builder: {
    day: { background: p.card, border: p.line, label: p.muted2, name: p.ink },
    dayActive: {
      background: p.brand,
      border: p.brand,
      label: "rgba(255,255,255,0.8)",
      name: "#ffffff",
    },
    training: p.brand,
    trainingActive: "#ffffff",
    rest: p.line2,
    invalid: p.danger,
  },
  today: { background: p.brandSoft, icon: p.brandText },
  trail: {
    line: p.line,
    label: p.muted2,
    labelToday: p.brandText,
    selectedMark: p.brand,
    done: { background: p.successStrong, icon: "#ffffff" },
    today: { background: p.brandTint, border: p.brand, text: p.brandText },
    missed: { border: p.line, text: p.placeholder },
    pending: { background: p.card, border: p.line2, text: p.ink2 },
    rest: p.line2,
  },
  hero: {
    watermark: withAlpha(p.featuredText, 0.1),
    divider: p.featuredLine,
    done: p.successInk,
    progressTrack: p.featuredTrack,
    progressFill: p.featuredAccent,
  },
  pips: {
    empty: p.track,
    plannedBackground: p.brandTint,
    plannedBorder: p.brandBar,
    done: p.brandBar,
    goalMet: p.success,
    gainedRing: p === darkPalette ? p.brandInk : p.brandSoft,
    gainedGoalRing: p === darkPalette ? p.successInk : p.successSoft,
    goalMarker: p.line2,
  },
  celebration: {
    background: p.successStrong,
    icon: "#ffffff",
    halo: p.successSoft,
  },
  goalNotice: {
    reached: { background: p.successSoft, icon: p.success },
    pending: { background: p.brandSoft, icon: p.brandText },
  },
  record: { background: p.brandSoft, icon: p.brandText },
  calendar: {
    navBackground: p.track,
    navIcon: p.ink2,
    trainedBackground: p.brand,
    trainedText: "#ffffff",
    todayBorder: p.brand,
    todayText: p.brandText,
    pastText: p.ink2,
    futureText: p.line,
  },
  emptyPlan: {
    sideBackground: mixColors(p.background, p.card, 0.5),
    sideBorder: p.line,
    sideText: p.line,
    centerBackground: p.card,
    centerBorder: p.line2,
    centerText: p.line2,
  },
  streak: {
    title: p.ink,
    text: p.muted2,
    flameBackground: p.warningSoft,
    flame: p.warning,
    dayOn: p.brand,
    dayOff: p.line2,
  },
  run: {
    set: {
      background: p.card,
      border: p.line2,
      text: p.ink,
      check: p.placeholder,
      currentBorder: p.brand,
      field: p.background,
      hint: p.line2,
      liftedBackground: p.track,
      liftedBorder: p.brand,
      addBorder: p.line,
      addText: p.brandText,
    },
    summary: {
      background: p.background,
      divider: p.track,
      value: p.ink,
      text: p.ink2,
      pending: p.warningInk,
    },
    setType: {
      groupBackground: p.background,
      divider: p.track,
      radioBorder: p.line2,
      radioSelectedBorder: p.brand,
      radioDot: p.brandBar,
      action: p.brandText,
    },
    details: {
      optionBorder: p.line,
      optionText: p.ink2,
      selectedBackground: p.brandTint,
      selectedBorder: p.brand,
      selectedText: p.ink,
      idealMark: p.line,
      suggestionBorder: p.line,
      suggestionText: p.ink2,
    },
    setDone: {
      background: p.successSoft,
      border: "transparent",
      text: p.successInk,
      checkBackground: p.successStrong,
      check: "#ffffff",
    },
    restPanel: {
      background: p.featured,
      text: p.featuredText,
      title: p.featuredTitle,
      ghostBorder: p.featuredLine,
      ghostBackground: p.featuredGhost,
      track: withAlpha(p.onBrand, 0.16),
      fill: p.onBrand,
      primaryBackground: p.onBrand,
      primaryText: p.featured,
    },
    progress: { track: p.track, fill: p.brandBar },
    imagePlaceholder: {
      stripeA: p.track,
      stripeB: p.card,
      labelBackground: p.card,
      label: p.muted2,
    },
  },
  setType: {
    WARM_UP: p.warningInk,
    FEEDER: p.infoInk,
    NORMAL: p.ink,
    DROP_SET: p.pinkInk,
    FAILURE: p.dangerInk,
    custom: p.brandText,
  },
  setTypeBackground: {
    WARM_UP: p.warningSoft,
    FEEDER: p.infoSoft,
    NORMAL: p.track,
    DROP_SET: p.pinkSoft,
    FAILURE: p.dangerSoft,
    custom: p.brandSoft,
  },
})

const addButton = (p: Palette) => ({
  border: p.line2,
  text: p.brandText,
})

const meal = (p: Palette) => ({
  iconBackground: p.brandSoft,
  icon: p.brandText,
  kcalText: p.brandText,
  item: p.ink,
  itemMeta: p.muted2,
  divider: p.line,
  emptyBorder: p.line2,
  addText: p.brandText,
})

const diet = (p: Palette) => ({
  day: {
    text: p.ink2,
    selectedBackground: p.successSoft,
    selectedText: p.successInk,
    selectedBorder: p.success,
    loggedDot: p.success,
  },
  tabs: {
    background: p.card,
    selectedBackground: p.successSoft,
    selectedText: p.successInk,
    text: p.muted2,
  },
  remainingBar: { fill: p.success, over: p.warning, track: p.track },
  macroTrack: p.track,
  scanBorder: p.line2,
  scanIcon: p.ink,
  timeline: {
    line: p.track,
    nodeRing: p.background,
    card: p.card,
    logged: {
      background: p.successStrong,
      icon: "#ffffff",
      kcal: p.successInk,
    },
    next: {
      background: p.successSoft,
      border: p.success,
      icon: p.success,
      status: p.successInk,
    },
    missed: {
      background: p.warningSoft,
      icon: p.warning,
      status: p.warningInk,
    },
    upcoming: { background: p.track, icon: p.muted2, status: p.muted2 },
    kcal: p.muted2,
  },
  placeholder: { border: p.track, text: p.line2 },
  mealChip: { background: p.card, border: p.line2, text: p.ink2 },
  mealChipActive: {
    background: p.brandTint,
    border: p.brand,
    text: p.brandText,
  },
})

const addFood = (p: Palette) => ({
  mealSelector: {
    background: p.card,
    selectedBackground: p.track,
    selectedText: p.ink,
    text: p.muted2,
  },
  scan: { background: p.successSoft, icon: p.success },
  card: p.card,
  divider: p.track,
  sectionAction: p.brandText,
  outlineAction: { border: p.line2, icon: p.ink },
  brandAction: { background: p.brand, icon: "#ffffff" },
})

const scanner = () => ({
  background: darkPalette.background,
  overlay: darkPalette.scrim,
  frame: darkPalette.success,
  text: "#ffffff",
  mutedText: "rgba(255,255,255,0.75)",
  button: darkPalette.scrim,
  buttonBorder: "rgba(255,255,255,0.4)",
})

const dietDetail = (p: Palette) => ({
  card: p.card,
  divider: p.track,
  macroLabel: p.ink2,
  macroValue: p.ink,
  mealIcon: { background: p.track, icon: p.ink2 },
  chevron: p.line2,
  gap: {
    warning: { text: p.warningInk, icon: p.warning },
    within: { text: p.successInk, icon: p.success },
  },
  confirmTile: { background: p.warningSoft, icon: p.warning },
  statBackground: p.background,
})

const dietEditor = (p: Palette) => ({
  card: p.card,
  divider: p.track,
  progressTrack: p.track,
  progressFill: p.success,
  progressOver: p.warning,
  onTarget: p.successInk,
  over: p.warningInk,
  mealIcon: p.ink2,
  chevron: p.line2,
  removeIcon: p.muted2,
  dashedBorder: p.line,
  dashedText: p.successInk,
  dashedIcon: p.success,
  addMeal: p.brandText,
})

const recipes = (p: Palette) => ({
  card: p.card,
  divider: p.track,
  badgeBackground: withAlpha(p.background, 0.82),
  badgeIcon: p.success,
  badgeText: p.successInk,
  coverButton: withAlpha(p.background, 0.7),
  coverButtonIcon: p.ink,
  portionSelectedBackground: p.successSoft,
  portionSelectedBorder: p.success,
  portionSelectedText: p.successInk,
  portionBorder: p.line,
  portionText: p.ink2,
  coverPickerBorder: p.line2,
  coverPickerBackground: p.card,
  coverPickerText: p.ink2,
  amountBackground: p.background,
  amountBorder: p.line,
  removeIcon: p.muted2,
  summaryBorder: p.track,
})

const productSheet = (p: Palette) => ({
  tile: { background: p.successSoft, icon: p.success },
  portionBackground: p.background,
  stepperBorder: p.line2,
  stepperIcon: p.ink,
})

const searchResult = (p: Palette) => ({
  background: p.card,
  border: p.line,
  pressed: p.track,
  value: p.ink,
  unit: p.muted2,
  addBackground: p.brand,
  addIcon: "#ffffff",
})

const water = (p: Palette) => ({
  ring: p.info,
  quickButton: {
    background: p.infoSoft,
    border: `${p.info}40`,
    text: p.infoInk,
  },
  bottle: {
    background: p.card,
    border: p.track,
    cap: p.track,
    fill: p.info,
    goalLine: withAlpha(p.ink, 0.35),
  },
  quickAmount: {
    background: p.infoSoft,
    text: p.infoInk,
    otherBorder: p.line2,
    otherText: p.ink,
  },
  status: { pending: p.infoInk, done: p.successInk },
  timeline: { background: p.card, divider: p.track, icon: p.muted2 },
})

const folder = (p: Palette) => {
  const idle = {
    back: mixColors(p.background, p.track, 0.5),
    sheet: p.track,
    sheetText: p.ink2,
    front: p.card,
    frontLine: p.line,
    meta: p.muted2,
  }

  return {
    newCell: {
      border: p.line,
      workout: { iconBackground: p.brandTint, accent: p.brandText },
      diet: { iconBackground: p.successSoft, accent: p.success },
    },
    workout: {
      idle: { ...idle, accent: p.brandText },
      active: {
        back: p.brandTint,
        sheet: p.brandSoft,
        sheetText: p.brandText,
        front: p.featured,
        frontLine: p.featuredLine,
        meta: p.ink2,
        accent: p.brandInk,
      },
    },
    diet: {
      idle: { ...idle, accent: p.successInk },
      active: {
        back: p.successSoft,
        sheet: mixColors(p.successSoft, p.success, 0.18),
        sheetText: p.successInk,
        front: mixColors(p.successSoft, p.success, 0.08),
        frontLine: p.success,
        meta: p.ink2,
        accent: p.successInk,
      },
    },
  }
}

const plan = (p: Palette) => ({
  default: {
    background: p.card,
    border: p.line,
    title: p.ink,
    text: p.muted2,
    eyebrow: p.brandText,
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
    eyebrow: p.brandText,
    check: p.success,
    buttonBackground: p.track,
    buttonText: p.muted2,
  },
  recommended: {
    background: p.featured,
    border: p.featuredLine,
    title: p.featuredTitle,
    text: p.featuredText,
    eyebrow: p.featuredAccent,
    check: p.featuredAccent,
    buttonGradient: brandGradient(p).brand,
    buttonText: "#ffffff",
  },
  discount: p.successInk,
  faq: {
    question: p.ink,
    answer: p.muted2,
    chevron: p.muted2,
    divider: p.line,
  },
})

const status = (p: Palette) => ({
  error: { iconBackground: p.dangerSoft, icon: p.danger },
  notFound: { code: p.brandText },
  activityIndicator: p.brandBar,
})

const area = (p: Palette) => ({
  today: {
    accent: p.ink,
    soft: p.track,
    ink: p.ink,
    glow: { color: p.ink, opacity: 0.08, centerX: "20%", height: 260 },
  },
  diet: {
    accent: p.success,
    soft: p.successSoft,
    ink: p.successInk,
    glow: { color: p.success, opacity: 0.16, centerX: "15%", height: 300 },
  },
  water: {
    accent: p.info,
    soft: p.infoSoft,
    ink: p.infoInk,
    glow: { color: p.info, opacity: 0.16, centerX: "50%", height: 320 },
  },
  workout: {
    accent: p.brandText,
    soft: p.brandSoft,
    ink: p.brandText,
    glow: { color: p.brand, opacity: 0.22, centerX: "15%", height: 300 },
  },
  progress: {
    accent: p.pink,
    soft: p.pinkSoft,
    ink: p.pinkInk,
    glow: { color: p.pink, opacity: 0.15, centerX: "15%", height: 300 },
  },
  profile: {
    accent: p.ink2,
    soft: p.track,
    ink: p.ink,
    glow: { color: p.ink, opacity: 0.08, centerX: "20%", height: 260 },
  },
})

export type AreaName = keyof ReturnType<typeof area>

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
  choice: choice(p),
  switch: switchColors(p),
  disabled: disabled(p),
  infoNote: infoNote(p),
  emptyState: emptyState(p),
  skeleton: skeleton(p),
  sheet: sheet(p),
  addButton: addButton(p),
  toast: toast(p),
  notification: notification(p),
  chart: chart(p),
  shareCard: shareCard(p),
  auth: auth(p),
  onboarding: onboarding(p),
  today: today(p),
  workout: workout(p),
  meal: meal(p),
  diet: diet(p),
  searchResult: searchResult(p),
  water: water(p),
  addFood: addFood(p),
  productSheet: productSheet(p),
  recipes: recipes(p),
  dietEditor: dietEditor(p),
  dietDetail: dietDetail(p),
  scanner: scanner(),
  plan: plan(p),
  status: status(p),
  area: area(p),
  folder: folder(p),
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
  display: {
    fontFamily: fonts.extrabold,
    fontSize: 44,
    lineHeight: 48,
    letterSpacing: -1.3,
  },
  price: {
    fontFamily: fonts.extrabold,
    fontSize: 32,
    lineHeight: 36,
    letterSpacing: -0.8,
  },
  pageTitle: {
    fontFamily: fonts.extrabold,
    fontSize: 26,
    lineHeight: 31,
    letterSpacing: -0.6,
  },
  value: {
    fontFamily: fonts.extrabold,
    fontSize: 24,
    lineHeight: 28,
    letterSpacing: -0.5,
  },
  sectionTitle: {
    fontFamily: fonts.extrabold,
    fontSize: 19,
    lineHeight: 24,
    letterSpacing: -0.2,
  },
  panelTitle: {
    fontFamily: fonts.extrabold,
    fontSize: 16,
    lineHeight: 20,
    letterSpacing: -0.16,
  },
  bodyLg: { fontFamily: fonts.medium, fontSize: 15, lineHeight: 22 },
  bodyStrong: { fontFamily: fonts.bold, fontSize: 14, lineHeight: 20 },
  body: { fontFamily: fonts.medium, fontSize: 14, lineHeight: 20 },
  label: { fontFamily: fonts.bold, fontSize: 13, lineHeight: 18 },
  eyebrow: { fontFamily: fonts.bold, fontSize: 13, lineHeight: 18 },
  sm: { fontFamily: fonts.medium, fontSize: 13, lineHeight: 18 },
  captionStrong: { fontFamily: fonts.semibold, fontSize: 12, lineHeight: 16 },
  caption: { fontFamily: fonts.medium, fontSize: 12, lineHeight: 16 },
  micro: { fontFamily: fonts.semibold, fontSize: 11, lineHeight: 14 },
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
  control: 999,
  field: 16,
  tile: 18,
  card: 22,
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
  screen: {
    paddingX: 16,
    sectionGap: 12,
    contentGapAboveDock: 30,
    contentBottomWithFooter: 120,
  },
  panel: { padding: 16, gap: 12 },
  button: {
    sm: 40,
    default: 48,
    lg: 52,
    paddingX: { sm: 16, default: 22, lg: 24 },
  },
  iconButton: 44,
  iconBox: { sm: 32, md: 40 },
  input: { height: 52, paddingX: 16, textAreaMinHeight: 96 },
  icon: { xs: 14, sm: 16, md: 18, lg: 22, xl: 24 },
  avatar: 40,
  dock: {
    padding: 6,
    itemWidth: 70,
    itemHeight: 52,
    iconSize: 22,
    bottomOffset: 16,
    sideGutter: 12,
    pressedScale: 0.94,
    fadeHeight: 56,
  },
  topbar: { paddingLeft: 16, paddingRight: 12, paddingY: 8, fadeHeight: 24 },
  sheet: {
    handleWidth: 40,
    handleHeight: 5,
    paddingX: 20,
    maxHeightRatio: 0.88,
  },
  ring: {
    avatar: { diameter: 52, stroke: 3 },
    medium: { diameter: 136, stroke: 12 },
    large: { diameter: 210, stroke: 16 },
  },
  progress: { height: 8, heightSm: 6 },
  switch: { width: 46, height: 26, thumb: 20 },
  emptyIcon: { box: 64, icon: 28, radius: 20 },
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
  chart: 700,
  shimmer: 1600,
  toast: 4000,
  easeOut: [0.2, 0.8, 0.2, 1] as const,
  pressedScale: 0.98,
  pressedOpacity: 0.7,
} as const

export const zIndex = {
  topbar: 20,
  dockFade: 25,
  footer: 30,
  dockSheet: 38,
  dock: 40,
  sheet: 60,
  toast: 80,
} as const

const base = {
  fonts,
  fontSize,
  typography,
  radii,
  spacing,
  sizes,
  motion,
  zIndex,
}

export const lightTheme = {
  scheme: "light" as const,
  colors: colors.light,
  shadows: shadows.light,
  gradients: brandGradient(lightPalette),
  ...base,
}
export const darkTheme = {
  scheme: "dark" as const,
  colors: colors.dark,
  shadows: shadows.dark,
  gradients: brandGradient(darkPalette),
  ...base,
}

export type Theme = typeof lightTheme | typeof darkTheme
export type Scheme = Theme["scheme"]

export const theme = { light: lightTheme, dark: darkTheme }
export const getTheme = (scheme: Scheme): Theme => theme[scheme]

export default theme
