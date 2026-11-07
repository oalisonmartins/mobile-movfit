# Movfit — identidade de cor

Uma marca, um matiz. Tudo o que é roxo no Movfit — logo, ícone, splash, botão,
anel de progresso, link — nasce do mesmo ponto do espaço de cor: o **Violeta
`#6a2cf0`**, matiz **287,3°** em OKLCH.

---

## 1. O problema que isso resolve

Antes havia **dois roxos**. O kit da marca usava Violeta `#6A2CF0` (matiz 287°)
no logo, no ícone e na splash; o app usava `#5b45e0` / `#6a52f2` (matiz 282°) no
botão, no link e nos gráficos. Os dois têm exatamente a mesma luminosidade
(L 0,513 em OKLCH), então a diferença não aparece como hierarquia — aparece como
**desalinho**: o ícone na tela de início e o botão logo abaixo são roxos
diferentes sem motivo.

As cinco cores do kit também não seguiam sistema: os matizes iam de 287° a 300°
sem regra, resultado de terem sido escolhidas uma a uma.

E a paleta tinha **26 pares de cor reprovados** nos critérios de contraste —
entre eles o placeholder de todo campo de formulário, a borda de todo campo e o
check branco da série concluída, que no modo escuro ficava em 1,9:1.

---

## 2. A decisão

**O Violeta não muda.** É a cor registrada, está nas lojas, nos ícones já
publicados e é o que as pessoas reconhecem. Ele é o centro do sistema, e tudo o
mais se ajusta a ele.

| | Antes | Depois | O que mudou |
| --- | --- | --- | --- |
| **Violeta** | `#6A2CF0` | `#6a2cf0` | nada |
| **Noite** | `#170B33` | `#130d35` | matiz 291,8° → 284,0° |
| **Uva** | `#3B1677` | `#331a7b` | matiz 293,3° → 286,2° |
| **Lavanda** | `#B79BFF` | `#ada0ff` | matiz 295,7° → 289,0° |
| **Névoa** | `#EFE8FF` | `#efedff` | matiz 299,7° → 291,0° |
| **Grafite** | — | `#12111e` | cor nova: a superfície escura do app |

O app passa a usar o Violeta como cor de marca no modo claro. No escuro ele sobe
um degrau (`#7240f5`), porque ali o preenchimento precisa de duas coisas ao mesmo
tempo: 4,5:1 com o texto branco por cima e 3:1 contra o card por baixo.

### Por que Grafite existe

A splash escura era Noite (`#170B33`), um roxo saturado; a primeira tela do app
era `#110f1a`, um cinza. O lançamento piscava entre as duas. **Grafite** é o
nome dessa superfície: o mesmo matiz 287°, com croma 0,026 em vez de 0,075 —
roxo o bastante para pertencer à marca, neutro o bastante para se ler em cima
dele por meia hora. É a recomendação do Radix: o cinza da interface carrega o
matiz da cor de destaque, sem competir com ela.

**Noite continua sendo cor de identidade** — fundo do logo negativo, do ícone
escuro, de peça de marketing. **Grafite é cor de produto** — fundo do app e da
splash.

---

## 3. Como a paleta é construída

### A escala roxa

Quinze degraus ancorados em 287,3°, com o croma em pico no 500 (que é o próprio
Violeta) e caindo para os dois lados. O matiz gira só **7° do extremo escuro ao
extremo claro** (284° → 291°) — o bastante para o roxo claro não parecer
acinzentado, pouco o bastante para a família continuar sendo uma coisa só.

As cinco cores do kit são degraus dessa escala: Noite é o 950, Uva é o 800,
Violeta é o 500, Lavanda é o 350, Névoa é o 100.

### Os neutros

Mesmo matiz, croma entre 0,004 e 0,026. Fundo, card, linha e texto são cinzas
com um fio de violeta dentro. É o que faz a interface parecer da mesma família
que o botão roxo sem ter nenhuma superfície roxa.

### Os status

Cinco papéis com matiz a pelo menos 40° um do outro e do roxo:

| Papel | Matiz | Para quê |
| --- | --- | --- |
| success | 152° | proteína, meta batida, check |
| warning | 72° | gordura, sequência, acima da meta |
| info | 222° | água, carboidrato, linha de meta |
| pink | 342° | peso |
| danger | 24° | erro, ação destrutiva |

Dentro de cada modo, todos têm **a mesma luminosidade por nível**: o ponto, o
texto (`*Ink`), o fundo tonal (`*Soft`) e o preenchido (`*Strong`). Nenhum grita
mais alto que o outro.

### As séries de gráfico, que são a exceção

Séries equiluminantes são harmônicas e **indistinguíveis para quem não percebe
matiz**. Perdido o matiz, sobra a luminosidade; se ela é igual, as cinco séries
viram a mesma cor. Por isso as séries — e só elas — são escalonadas em dois
patamares de luminosidade. A separação perceptual do par mais próximo sob
deuteranopia subiu de **0,045 para 0,125** (OKLab) no modo claro, e de 0,056 para 0,165 no escuro — quase o triplo, sem nenhuma
série ficar abaixo de 3:1 contra o card.

Os status continuam equiluminantes de propósito: eles nunca precisam ser
distinguidos entre si — aparecem um de cada vez, sempre com ícone, seta ou
rótulo.

---

## 4. Regras de uso

**Roxo saturado só em destaque.** Botão principal, item ativo do dock, seleção,
anel, link, série 1. Superfície nunca.

**Texto colorido usa sempre o tom `*Ink`.** O tom de ponto serve para ícone e
gráfico; como texto ele não alcança 4,5:1.

**Preenchido com texto branco usa `*Strong`.** Botão destrutivo, selo da topbar,
check da série concluída.

**Barras, anéis e séries usam `brandBar`**, não `brand`. No modo escuro os dois
são diferentes: o preenchimento precisa de texto branco em cima, a barra não
precisa e pode ser mais clara, o que lhe dá contraste melhor contra o card.

**Borda de controle usa `line2`** (3:1 — campo, switch, botão outline, chip de
seleção). **Divisória usa `line`** (1,7:1 — borda de card, grade de gráfico).
São coisas diferentes: uma delimita um controle e é exigida pela WCAG 1.4.11, a
outra organiza a leitura.

**Botão tem quatro variantes e nada mais:** `primary` (Violeta preenchido),
`outline` (superfície + `line2`), `ghost` (só rótulo em `brandText`) e `destructive`
(`dangerStrong`). Uma por nível de ênfase. O degradê da marca é fundo
(`gradients.brand`, nos tiles de Auth), nunca controle — era o antigo `glow`, um
segundo botão principal com outra pele. Verde é cor de dado, não de botão: o antigo
`success` pintava uma ação que é só a principal do seu bloco.

**Desativado e carregando não são opacidade.** Os dois usam `colors.disabled` (fundo
`track`, rótulo e ícone `muted2`, borda `line`), porque nos dois casos o toque não faz
nada. Opacidade no controle inteiro compunha rótulo e preenchimento contra o fundo ao
mesmo tempo e derrubava o texto branco do `primary` para 2,45:1 no claro; com o token
o rótulo fica em 5,2:1 nos dois modos. Quem diz "inerte" é a cor, não a transparência.

**Nenhuma cor nova fora de `src/constants/theme.ts`.** Cor nova de status: mesmo
L/C da tabela do modo, matiz a pelo menos 40° das vizinhas e do roxo.

---

## 5. Sobre o logo

O traço **não mudou**. Todos os arquivos continuam monocromáticos, um arquivo
por cor, sem degradê — o que mudou foi só o valor de cada cor. As peças em
Violeta, branco e preto estão **idênticas**; mudaram as versões em Noite,
Lavanda, Névoa e Uva, e a splash escura, que passou para Grafite.

Fundo claro: Violeta ou Noite. Fundo escuro: branco ou Lavanda. Impressão P&B:
preto. Lavanda sobre Noite dá 8,1:1 — é a combinação do ícone escuro.

### Dentro do app

`src/components/common/BrandMark.tsx` traz o traço do kit em `react-native-svg`, com o
transform do arquivo já aplicado aos números do caminho — é o mesmo desenho, sem
nada em tempo de execução (conferido pixel a pixel contra o SVG do kit).

| | Onde |
| --- | --- |
| `variant="horizontal"` | `Logo` (boas-vindas) e o rodapé de Configurações |
| `variant="symbol"` | `LoadingIndicator`, pulsando |

A cor padrão é `colors.text.brand`: Violeta no claro, Lavanda no escuro — a mesma
regra do kit. `gradient={gradients.brand}` existe para quando o degradê da marca
fizer sentido.

**Nunca escreva "Movfit" em Inter para simular a marca.** O letreiro é contorno,
não fonte; use `BrandMark`.

---

## 6. Contraste em uma tabela

| | sobre branco | sobre preto |
| --- | --- | --- |
| Noite `#130d35` | 18,5:1 | 1,1:1 |
| Uva `#331a7b` | 13,3:1 | 1,6:1 |
| Violeta `#6a2cf0` | 6,5:1 | 3,2:1 |
| Lavanda `#ada0ff` | 2,3:1 | 9,3:1 |
| Névoa `#efedff` | 1,2:1 | 18,2:1 |
| Grafite `#12111e` | 18,7:1 | 1,1:1 |

O Violeta passa AA com texto branco (6,5:1) — é o que permite usá-lo como
preenchimento de botão sem truque.

---

## 7. O que ainda falta fora da paleta

- **Build nativo**: `app.json` já aponta para as cores novas (splash clara em
  `#f8f7fc`, escura em `#12111e`, fundo do ícone adaptativo em `#6a2cf0`), mas
  `android/` e `ios/` são saída de `expo prebuild` e não estão versionados — as
  cores só chegam ao aparelho depois de `npx expo prebuild --clean` e de um novo
  build.
- **Ícone do iOS**: `assets/expo.icon` passou a usar o símbolo do Movfit sobre o
  degradê automático do Violeta, no lugar do símbolo do Expo. Vale conferir o
  enquadramento no Icon Composer do Xcode antes de publicar.
- Os **`.mp4` das animações** do kit mantiveram o fundo antigo (Noite/Névoa): o
  ambiente não tem codificador de vídeo. Os `.svg`, `.lottie.json` e `.gif`
  foram atualizados e os vídeos podem ser regerados a partir deles.

---

Medições e método: [ACESSIBILIDADE-DE-COR.md](./ACESSIBILIDADE-DE-COR.md).
