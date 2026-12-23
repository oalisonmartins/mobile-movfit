export const TILE_WIDTH = 72 as const

export const TILE_HEIGHT = 96 as const

export const TILE_BORDER_WIDTH = 2 as const

export const TILE_FONT_SIZE = 32 as const

export const TILES_WIDTH = 200 as const

export const TILES_HEIGHT = 116 as const

export const SIDE_TILE_OFFSET = 14 as const

export const SIDE_TILE_TILT = 8 as const

export const TITLE_FONT_SIZE = 26 as const

export const TITLE_LINE_HEIGHT = 30 as const

export const DESCRIPTION_LINE_HEIGHT = 22 as const

export const TILES = [
  {
    letter: "A",
    left: 6,
    top: SIDE_TILE_OFFSET,
    tilt: -SIDE_TILE_TILT,
    isCenter: false,
  },
  { letter: "B", left: 64, top: 0, tilt: 0, isCenter: true },
  {
    letter: "C",
    left: 122,
    top: SIDE_TILE_OFFSET,
    tilt: SIDE_TILE_TILT,
    isCenter: false,
  },
] as const
