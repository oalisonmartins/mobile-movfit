export const FRAME_HEIGHT = 180 as const

export const FRAME_SIDE_MARGIN = 45 as const

export const CORNER_SIZE = 34 as const

export const CORNER_WIDTH = 4 as const

export const CORNER_RADIUS = 18 as const

export const LINE_INSET = 16 as const

export const LINE_HEIGHT = 2 as const

export const LINE_TRAVEL = FRAME_HEIGHT - LINE_INSET * 2

export const SWEEP_DURATION = 1600 as const

export const CORNERS = [
  { key: "topLeft", top: 0, left: 0, borderTopLeftRadius: CORNER_RADIUS },
  { key: "topRight", top: 0, right: 0, borderTopRightRadius: CORNER_RADIUS },
  {
    key: "bottomLeft",
    bottom: 0,
    left: 0,
    borderBottomLeftRadius: CORNER_RADIUS,
  },
  {
    key: "bottomRight",
    bottom: 0,
    right: 0,
    borderBottomRightRadius: CORNER_RADIUS,
  },
] as const
