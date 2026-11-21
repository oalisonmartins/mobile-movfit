const HEX_CHANNEL_STARTS = [0, 2, 4]

const readChannels = (hexColor: string) => {
  const hex = hexColor.replace("#", "")

  return HEX_CHANNEL_STARTS.map(start =>
    Number.parseInt(hex.slice(start, start + 2), 16),
  )
}

const toHexChannel = (value: number) =>
  Math.round(value).toString(16).padStart(2, "0")

export const mixColors = (
  baseColor: string,
  overlayColor: string,
  overlayWeight: number,
) => {
  const baseChannels = readChannels(baseColor)
  const overlayChannels = readChannels(overlayColor)
  const mixedChannels = baseChannels.map(
    (channel, channelIndex) =>
      channel +
      ((overlayChannels[channelIndex] ?? channel) - channel) * overlayWeight,
  )

  return `#${mixedChannels.map(toHexChannel).join("")}`
}
