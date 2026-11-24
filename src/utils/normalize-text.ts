export const normalizeText = (text: string) => {
  return text.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
}
