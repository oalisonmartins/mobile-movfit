// Remove acentos e caixa para comparar textos em buscas ("Açúcar" ≈ "acucar").
export const normalizeText = (value: string) => {
  return value.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
}
