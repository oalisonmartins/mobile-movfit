const LOG_ENTRIES_COPY = {
  describePartialLog: (createdCount: number, totalCount: number) => {
    return `Só ${createdCount} de ${totalCount} alimentos foram registrados. Tente novamente para registrar o restante.`
  },
} as const

export { LOG_ENTRIES_COPY }
