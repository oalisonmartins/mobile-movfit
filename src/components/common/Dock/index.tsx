import { Bar } from "./Bar"
import { Item } from "./Item"
import { Pill } from "./Pill"
import { QuickAdd } from "./QuickAdd"
import { Root } from "./Root"
import { Surface } from "./Surface"

export { DOCK_SLOTS, type DockSlot } from "./slots"
export { useDockMetrics } from "./use-dock-metrics"

export const Dock = {
  Root,
  Bar,
  Pill,
  Item,
  Surface,
  QuickAdd,
}
