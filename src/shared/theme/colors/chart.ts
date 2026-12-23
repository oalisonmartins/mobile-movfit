import { withAlpha } from "@/shared/helpers/colors/with-alpha"
import { darkPalette, type Palette } from "@/shared/theme/palette"

export function chart(p: Palette) {
  return {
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
  }
}
