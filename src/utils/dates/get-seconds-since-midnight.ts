export const getSecondsSinceMidnight = (date: Date) =>
  date.getHours() * 60 * 60 + date.getMinutes() * 60 + date.getSeconds()
