export interface IdealRangeRow {
  key: string
  label: string
  sets: number
  contextSets?: number
  detail?: string
  isExpanded?: boolean
}

export type IdealRangeMode = "week" | "contribution"
