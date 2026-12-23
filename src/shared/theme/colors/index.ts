import { darkPalette, lightPalette, type Palette } from "@/shared/theme/palette"
import { auth, onboarding } from "./auth"
import { folder, panel, plan, shareCard } from "./cards"
import { chart } from "./chart"
import {
  button,
  chip,
  choice,
  disabled,
  input,
  segmented,
  switchColors,
} from "./controls"
import { area, hydration, today } from "./dashboard"
import {
  emptyState,
  notification,
  offline,
  progress,
  sheet,
  skeleton,
  toast,
} from "./feedback"
import { dock, header, topbar } from "./navigation"
import {
  addFood,
  diet,
  dietDetail,
  dietEditor,
  meal,
  productSheet,
  recipes,
  scanner,
  searchResult,
} from "./nutrition"
import { status, surface, text, tones } from "./semantic"
import { workout } from "./workout"

function buildColors(p: Palette) {
  return {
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
    progress: progress(p),
    segmented: segmented(p),
    chip: chip(p),
    choice: choice(p),
    switch: switchColors(p),
    disabled: disabled(p),
    emptyState: emptyState(p),
    skeleton: skeleton(p),
    offline: offline(p),
    sheet: sheet(p),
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
    hydration: hydration(p),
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
  }
}

export type Colors = ReturnType<typeof buildColors>

export const colors: Record<"light" | "dark", Colors> = {
  light: buildColors(lightPalette),
  dark: buildColors(darkPalette),
}
