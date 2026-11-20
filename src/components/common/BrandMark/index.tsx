import { useId } from "react"
import Svg, { Defs, LinearGradient, Path, Stop } from "react-native-svg"

import { useUnistyles } from "react-native-unistyles"

// Traço do kit da marca (01-logo/svg), com o transform do arquivo já aplicado aos
// números do caminho — o que está aqui é o mesmo desenho, sem nada em tempo de
// execução. O letreiro é contorno, não fonte: não escreva "Movfit" em Inter para
// simular a marca.
const SHAPES = {
  symbol: {
    viewBox: "0 0 486.41 355.52",
    aspect: 1.3682,
    path: "M38.89 315.89L89.47 38.88L188.8 142.93L157.89 187.79L125.24 150.03L106.29 254L106.44 258.49L314.72 40.49L326.24 107.8L447.53 48.03L298.59 214.23L284.81 143.56L68.41 308.45L48.23 313.95ZM299.08 310.07L292.93 306.47L270.7 213.55L217.35 221.9L274.88 181.64L287.82 242.32L289.18 246.27L342.35 198.85L362.26 316.63Z",
  },
  word: {
    viewBox: "524 101 846 156",
    aspect: 5.4231,
    path: "M534.19 111.97L534.35 246.04L563.59 245.87L563.69 163.33L595.63 213.99L606.32 214.87L638.53 163.78L638.13 245.92L667.85 245.87L667.85 111.87L639.38 111.87L601.11 171.53L563.14 112.06ZM738.52 121.36A69.2 69.48 55.62 1 1 816.67 235.6A69.2 69.48 55.62 1 1 738.52 121.36ZM738.65 178A38.82 41.36 0.45 1 0 816.3 178.61A38.82 41.36 0.45 1 0 738.65 178ZM968.18 112.11L935.66 201.62L903.2 112.04L871.13 112.04L921.82 245.92L949.65 246.23L1000.69 111.92ZM1038.89 112.07L1038.66 245.87L1068.87 245.87L1069.39 195.6L1121.37 195.32L1121.32 167.94L1068.95 167.78L1068.97 138.8L1131.27 138.61L1131.27 111.87ZM1179.47 112.04L1179.67 245.79L1209.34 245.99L1209.34 112.04ZM1254.27 112.13L1253.98 138.25L1292.5 139.17L1292.12 246.01L1322.14 245.73L1322.59 138.73L1359.87 138.63L1360.01 111.83Z",
  },
  horizontal: {
    viewBox: "0 0 1397.82 355.52",
    aspect: 3.9318,
    path: "M38.89 315.89L89.47 38.88L188.8 142.93L157.89 187.79L125.24 150.03L106.29 254L106.44 258.49L314.72 40.49L326.24 107.8L447.53 48.03L298.59 214.23L284.81 143.56L68.41 308.45L48.23 313.95ZM299.08 310.07L292.93 306.47L270.7 213.55L217.35 221.9L274.88 181.64L287.82 242.32L289.18 246.27L342.35 198.85L362.26 316.63ZM534.19 111.97L534.35 246.04L563.59 245.87L563.69 163.33L595.63 213.99L606.32 214.87L638.53 163.78L638.13 245.92L667.85 245.87L667.85 111.87L639.38 111.87L601.11 171.53L563.14 112.06ZM738.52 121.36A69.2 69.48 55.62 1 1 816.67 235.6A69.2 69.48 55.62 1 1 738.52 121.36ZM738.65 178A38.82 41.36 0.45 1 0 816.3 178.61A38.82 41.36 0.45 1 0 738.65 178ZM968.18 112.11L935.66 201.62L903.2 112.04L871.13 112.04L921.82 245.92L949.65 246.23L1000.69 111.92ZM1038.89 112.07L1038.66 245.87L1068.87 245.87L1069.39 195.6L1121.37 195.32L1121.32 167.94L1068.95 167.78L1068.97 138.8L1131.27 138.61L1131.27 111.87ZM1179.47 112.04L1179.67 245.79L1209.34 245.99L1209.34 112.04ZM1254.27 112.13L1253.98 138.25L1292.5 139.17L1292.12 246.01L1322.14 245.73L1322.59 138.73L1359.87 138.63L1360.01 111.83Z",
  },
} as const

type Props = {
  /** `symbol` é só o símbolo; `word` é só o letreiro; `horizontal` é o conjunto símbolo + letreiro. */
  variant?: keyof typeof SHAPES
  /** Altura em pixels; a largura acompanha a proporção do desenho. */
  height?: number
  /** Cor chapada. Ignorada quando `gradient` é passado. */
  color?: string
  /** Par de cores do degradê da marca (`gradients.brand`). */
  gradient?: readonly [string, string]
}

export const BrandMark = ({
  variant = "symbol",
  height = 28,
  color,
  gradient,
}: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const shape = SHAPES[variant]
  const gradientId = `brand-mark-${useId().replace(/[^a-zA-Z0-9]/g, "")}`
  const fill = gradient ? `url(#${gradientId})` : (color ?? colors.text.brand)

  return (
    <Svg width={height * shape.aspect} height={height} viewBox={shape.viewBox}>
      {gradient ? (
        <Defs>
          <LinearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor={gradient[0]} />
            <Stop offset="1" stopColor={gradient[1]} />
          </LinearGradient>
        </Defs>
      ) : null}
      <Path d={shape.path} fill={fill} fillRule="evenodd" />
    </Svg>
  )
}
