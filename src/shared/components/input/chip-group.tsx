import { ChevronDown, ChevronUp } from "lucide-react-native"
import { useState } from "react"
import { Pressable, View } from "react-native"
import Animated, { FadeIn } from "react-native-reanimated"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { Text } from "@/shared/components/text"
import { useReduceMotion } from "@/shared/hooks/use-reduce-motion"
import { motion, radii, sizes, spacing } from "@/shared/theme"
import { Option } from "@/shared/types/option"
import { ChipToggle } from "./chip-toggle"

interface ChipGroupProps<T extends string> {
  label: string
  options: Option<T>[]
  selected: T[]
  max?: number
  collapsedCount?: number
  itemsName?: string
  getAccentColor?: (value: T) => string | undefined
  onToggle: (value: T) => void
}

export function ChipGroup<T extends string>({
  label,
  options,
  selected,
  max,
  collapsedCount = 6,
  itemsName = "opções",
  getAccentColor,
  onToggle,
}: ChipGroupProps<T>) {
  const {
    theme: { colors },
  } = useUnistyles()
  const reduceMotion = useReduceMotion()
  const [expanded, setExpanded] = useState(false)

  const isFull = max !== undefined && selected.length >= max

  // Recolhido, mostra as primeiras opções e mantém visíveis as selecionadas que estão além do corte,
  // sem reordenar a lista: os chips não mudam de lugar ao serem tocados.
  const visibleOptions = expanded
    ? options
    : options.filter((option, index) => {
        return index < collapsedCount || selected.includes(option.value)
      })

  const hiddenCount = options.length - visibleOptions.length
  const canCollapse = expanded && options.length > collapsedCount
  const ToggleIcon = expanded ? ChevronUp : ChevronDown

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text
          variant="captionStrong"
          tone="secondary"
          accessibilityRole="header"
        >
          {label}
        </Text>

        {max !== undefined && (
          <Text
            variant="captionStrong"
            tone={isFull ? "primary" : "muted"}
            accessibilityLabel={`${selected.length} de ${max} selecionados`}
          >
            {selected.length} de {max}
          </Text>
        )}
      </View>

      <View style={styles.chips}>
        {visibleOptions.map((option, index) => {
          const isSelected = selected.includes(option.value)
          const isRevealed = expanded && index >= collapsedCount && !isSelected

          return (
            <Animated.View
              key={option.value}
              entering={
                isRevealed && !reduceMotion
                  ? FadeIn.duration(motion.base)
                  : undefined
              }
            >
              <ChipToggle
                label={option.label}
                isSelected={isSelected}
                isDisabled={isFull && !isSelected}
                accentColor={getAccentColor?.(option.value)}
                onPress={() => {
                  onToggle(option.value)
                }}
              />
            </Animated.View>
          )
        })}

        {hiddenCount > 0 ||
          (canCollapse && (
            <Pressable
              onPress={() => {
                setExpanded(current => {
                  return !current
                })
              }}
              accessibilityRole="button"
              accessibilityState={{ expanded }}
              accessibilityLabel={
                expanded
                  ? `Mostrar menos ${itemsName}`
                  : `Mostrar mais ${hiddenCount} ${itemsName}`
              }
              hitSlop={4}
              style={({ pressed }) => {
                return [styles.more, { opacity: pressed ? 0.6 : 1 }]
              }}
            >
              <Text variant="label" color={colors.button.ghost.text}>
                {expanded ? "Mostrar menos" : `+${hiddenCount} mais`}
              </Text>

              <ToggleIcon
                size={sizes.icon.sm}
                color={colors.button.ghost.text}
              />
            </Pressable>
          ))}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: spacing[2.5],
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing[2],
  },
  more: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[1],
    height: sizes.minTouch,
    paddingHorizontal: spacing[3],
    borderRadius: radii.full,
  },
})
