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
  panel: {
    padding: 16,
    gap: 12,
  },
  button: {
    sm: 40,
    default: 48,
    lg: 52,
    paddingX: {
      sm: 16,
      default: 22,
      lg: 24,
    },
  },
  iconButton: 44,
  iconBox: {
    sm: 32,
    md: 40,
  },
  input: {
    height: 52,
    paddingX: 16,
    textAreaMinHeight: 96,
  },
  icon: {
    xs: 14,
    sm: 16,
    md: 18,
    lg: 22,
    xl: 24,
  },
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
  topbar: {
    paddingLeft: 16,
    paddingRight: 12,
    paddingY: 8,
    fadeHeight: 24,
  },
  sheet: {
    handleWidth: 40,
    handleHeight: 5,
    paddingX: 20,
    maxHeightRatio: 0.88,
  },
  ring: {
    avatar: {
      diameter: 52,
      stroke: 3,
    },
    medium: {
      diameter: 136,
      stroke: 12,
    },
    large: {
      diameter: 210,
      stroke: 16,
    },
  },
  progress: {
    height: 8,
    heightSm: 6,
  },
  switch: {
    width: 46,
    height: 26,
    thumb: 20,
  },
  emptyIcon: {
    box: 64,
    icon: 28,
    radius: 20,
  },
  skeleton: {
    line: 14,
    title: 30,
    card: 128,
  },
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
