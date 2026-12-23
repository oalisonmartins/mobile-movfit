const BARCODE_SCANNER_COPY = {
  close: "Fechar leitor",
  torchOn: "Ligar lanterna",
  torchOff: "Desligar lanterna",
  frameLabel: "Área de leitura do código de barras",
  title: "Aponte para o código de barras",
  describeHint: (mealName: string) => {
    return `A leitura é automática. Vamos adicionar ao ${mealName.toLowerCase()}.`
  },
  hint: "A leitura é automática.",
  searching: "Procurando o produto…",
  notFoundTitle: "Não encontramos este produto",
  notFoundHint: "Busque pelo nome ou tente ler outro código.",
  tryAgain: "Ler outro código",
  typeCode: "Digitar o código",
  searchByName: "Buscar pelo nome",
  scanAnother: "Escanear outro",
  permission: {
    title: "Precisamos da câmera",
    description:
      "Permita o acesso à câmera para ler o código de barras dos alimentos.",
    deniedDescription:
      "O acesso à câmera foi negado. Libere nos ajustes do aparelho ou digite o código.",
    allow: "Permitir câmera",
    openSettings: "Abrir ajustes",
  },
  manual: {
    title: "Digitar o código",
    description: "Os números ficam embaixo das barras.",
    label: "Código de barras",
    placeholder: "7891000100103",
    submit: "Buscar",
    invalid: "Digite de 8 a 14 números.",
  },
} as const

export { BARCODE_SCANNER_COPY }
