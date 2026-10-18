export type ChartPoint = {
  label: string
  value: number
}

export type LineSeries = {
  key: string
  label: string
  color: string
  values: (number | null)[]
}

export type FormatValue = (value: number) => string
