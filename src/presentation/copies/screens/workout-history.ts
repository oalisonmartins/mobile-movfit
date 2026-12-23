const WORKOUT_HISTORY_COPY = {
  title: "Histórico",
  previousMonth: "Mês anterior",
  nextMonth: "Próximo mês",
  describeMonth: (month: string, count: number) => {
    return `${month} · ${count} ${count === 1 ? "treino" : "treinos"}`
  },
  weekDayInitials: [
    { key: "MONDAY", label: "S" },
    { key: "TUESDAY", label: "T" },
    { key: "WEDNESDAY", label: "Q" },
    { key: "THURSDAY", label: "Q" },
    { key: "FRIDAY", label: "S" },
    { key: "SATURDAY", label: "S" },
    { key: "SUNDAY", label: "D" },
  ],
  describeDay: (day: number, isTrained: boolean, isToday: boolean) => {
    return [
      String(day),
      isToday ? "hoje" : null,
      isTrained ? "com treino" : null,
    ]
      .filter(Boolean)
      .join(", ")
  },
  describeMeta: (duration: string, sets: number, records: number) => {
    return [
      duration,
      `${sets} ${sets === 1 ? "série" : "séries"}`,
      records > 0
        ? `${records} ${records === 1 ? "recorde" : "recordes"}`
        : null,
    ]
      .filter(Boolean)
      .join(" · ")
  },
  describeSessionLabel: (date: string, name: string, meta: string) => {
    return `${date}, ${name}, ${meta}. Ver resumo`
  },
  empty: "Seus treinos concluídos vão aparecer aqui",
  emptyMonth: "Nenhum treino neste mês",
} as const

export { WORKOUT_HISTORY_COPY }
