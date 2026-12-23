import { ChevronLeft, ChevronRight } from "lucide-react-native"
import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  CELL_BORDER_WIDTH,
  CELL_HEIGHT,
  CELL_WIDTH,
  DISABLED_OPACITY,
  NAV_SIZE,
} from "@/presentation/constants/workout-history/month-calendar"
import { WORKOUT_HISTORY_COPY } from "@/presentation/copies/screens/workout-history"
import type { MonthCalendarCell } from "@/presentation/helpers/dates/build-month-calendar/types"
import { Text } from "@/shared/components/text"
import { fonts, radii, sizes, spacing } from "@/shared/theme"

interface MonthCalendarProps {
  title: string
  cells: MonthCalendarCell[]
  canGoNext: boolean
  onPrevious: () => void
  onNext: () => void
}

export function MonthCalendar({
  title,
  cells,
  canGoNext,
  onPrevious,
  onNext,
}: MonthCalendarProps) {
  const {
    theme: { colors },
  } = useUnistyles()
  const { calendar } = colors.workout

  function renderNav(
    direction: "previous" | "next",
    isDisabled: boolean,
    onPress: () => void,
  ) {
    const NavIcon = direction === "previous" ? ChevronLeft : ChevronRight

    return (
      <Pressable
        onPress={onPress}
        disabled={isDisabled}
        accessibilityRole="button"
        accessibilityLabel={
          direction === "previous"
            ? WORKOUT_HISTORY_COPY.previousMonth
            : WORKOUT_HISTORY_COPY.nextMonth
        }
        accessibilityState={{ disabled: isDisabled }}
        hitSlop={(sizes.minTouch - NAV_SIZE) / 2}
        style={[
          styles.nav,
          { backgroundColor: calendar.navBackground },
          isDisabled && styles.disabled,
        ]}
      >
        <NavIcon size={sizes.icon.sm} color={calendar.navIcon} />
      </Pressable>
    )
  }

  function describeCellColors(cell: MonthCalendarCell) {
    if (cell.state === "trained") {
      return {
        box: { backgroundColor: calendar.trainedBackground },
        text: calendar.trainedText,
      }
    }
    if (cell.state === "today") {
      return {
        box: {
          borderWidth: CELL_BORDER_WIDTH,
          borderColor: calendar.todayBorder,
        },
        text: calendar.todayText,
      }
    }
    if (cell.state === "future") {
      return { box: null, text: calendar.futureText }
    }

    return { box: null, text: calendar.pastText }
  }

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        {renderNav("previous", false, onPrevious)}

        <Text variant="bodyStrong" accessibilityRole="header">
          {title}
        </Text>

        {renderNav("next", !canGoNext, onNext)}
      </View>

      <View style={styles.grid}>
        {WORKOUT_HISTORY_COPY.weekDayInitials.map(initial => {
          return (
            <View key={initial.key} style={styles.cell}>
              <Text variant="micro" tone="muted" style={styles.centered}>
                {initial.label}
              </Text>
            </View>
          )
        })}

        {cells.map(cell => {
          const cellColors = describeCellColors(cell)

          return (
            <View key={cell.key} style={styles.cell}>
              {!!cell.dayNumber && (
                <View
                  accessible
                  accessibilityLabel={WORKOUT_HISTORY_COPY.describeDay(
                    cell.dayNumber,
                    cell.state === "trained",
                    cell.state === "today",
                  )}
                  style={[styles.day, cellColors.box]}
                >
                  <Text
                    variant="sm"
                    color={cellColors.text}
                    style={
                      cell.state === "trained" ? styles.trained : undefined
                    }
                  >
                    {cell.dayNumber}
                  </Text>
                </View>
              )}
            </View>
          )
        })}
      </View>
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    card: {
      borderRadius: radii["3xl"],
      padding: spacing[4],
      gap: spacing[3],
      backgroundColor: theme.colors.surface.card,
    },
    header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    nav: {
      width: NAV_SIZE,
      height: NAV_SIZE,
      borderRadius: radii.full,
      alignItems: "center",
      justifyContent: "center",
    },
    disabled: {
      opacity: DISABLED_OPACITY,
    },
    grid: {
      flexDirection: "row",
      flexWrap: "wrap",
      rowGap: spacing[1.5],
    },
    cell: {
      width: CELL_WIDTH,
      paddingHorizontal: spacing[0.5],
    },
    centered: {
      textAlign: "center",
    },
    day: {
      height: CELL_HEIGHT,
      borderRadius: radii.lg,
      alignItems: "center",
      justifyContent: "center",
    },
    trained: {
      fontFamily: fonts.extrabold,
    },
  }
})
