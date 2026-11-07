import { Bar } from "./Bar"
import { Item } from "./Item"
import { Pill } from "./Pill"
import { Root } from "./Root"
import { Surface } from "./Surface"

export { DOCK_SLOTS, type DockSlot, MORE_ROUTES } from "./slots"
export { useDockMetrics } from "./use-dock-metrics"

export const Dock = {
  Root,
  Bar,
  Pill,
  Item,
  Surface,
}
