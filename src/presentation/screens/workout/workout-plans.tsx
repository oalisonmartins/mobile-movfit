import { Dumbbell, Plus } from "lucide-react-native"
import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { WORKOUT_PLANS_COPY } from "@/presentation/copies/screens/workout-plans"
import type { UseWorkoutPlansReturn } from "@/presentation/hooks/screens/workout/use-workout-plans"
import { IconButton } from "@/shared/components/button"
import {
  EmptyState,
  ErrorState,
  ScreenSkeleton,
} from "@/shared/components/feedback"
import { BackHeader, Screen } from "@/shared/components/layout"
import { NewFolderCell } from "@/shared/components/new-folder-cell"
import { PlanFolder } from "@/shared/components/plan-folder"
import { Text } from "@/shared/components/text"

const GRID_COLUMNS = 2

interface WorkoutPlansScreenProps extends UseWorkoutPlansReturn {}

type PreviousFolder = UseWorkoutPlansReturn["previous"][number]

type GridCell = { kind: "folder"; folder: PreviousFolder } | { kind: "new" }

function toRows(cells: GridCell[]) {
  return Array.from(
    { length: Math.ceil(cells.length / GRID_COLUMNS) },
    (_, rowIndex) => {
      return cells.slice(
        rowIndex * GRID_COLUMNS,
        rowIndex * GRID_COLUMNS + GRID_COLUMNS,
      )
    },
  )
}

export function WorkoutPlansScreen({
  isPending,
  error,
  isEmpty,
  onBack,
  onNewPlan,
  current,
  previous,
  refresh,
}: WorkoutPlansScreenProps) {
  const cells: GridCell[] = [
    ...previous.map(folder => {
      return {
        kind: "folder" as const,
        folder,
      }
    }),
    { kind: "new" },
  ]

  function renderCell(cell: GridCell) {
    if (cell.kind === "new") {
      return (
        <NewFolderCell
          key="new"
          label={WORKOUT_PLANS_COPY.newPlan}
          area="workout"
          onPress={onNewPlan}
        />
      )
    }

    const { id, ...folder } = cell.folder

    return <PlanFolder key={id} size="sm" area="workout" {...folder} />
  }

  function renderContent() {
    if (isPending) {
      return <ScreenSkeleton cards={2} />
    }

    if (error) {
      return <ErrorState message={error.message} onRetry={refresh} />
    }

    if (isEmpty) {
      return (
        <EmptyState
          icon={Dumbbell}
          title={WORKOUT_PLANS_COPY.empty.title}
          description={WORKOUT_PLANS_COPY.empty.description}
          actionLabel={WORKOUT_PLANS_COPY.empty.action}
          onAction={onNewPlan}
        />
      )
    }

    return (
      <>
        {current && (
          <View style={styles.section}>
            <Text variant="label" tone="muted" style={styles.sectionTitle}>
              {WORKOUT_PLANS_COPY.current}
            </Text>
            <PlanFolder
              size="lg"
              area="workout"
              name={current.name}
              meta={current.meta}
              sheets={current.sheets}
              activeLabel={current.activeLabel}
              onPress={current.onPress}
            />
          </View>
        )}

        <View style={styles.section}>
          {previous.length > 0 && (
            <Text variant="label" tone="muted" style={styles.sectionTitle}>
              {WORKOUT_PLANS_COPY.describePrevious(previous.length)}
            </Text>
          )}

          {toRows(cells).map(row => {
            return (
              <View
                key={row
                  .map(cell => {
                    return cell.kind === "new" ? "new" : cell.folder.id
                  })
                  .join("-")}
                style={styles.row}
              >
                {row.map(renderCell)}
                {row.length < GRID_COLUMNS && <View style={styles.filler} />}
              </View>
            )
          })}
        </View>
      </>
    )
  }

  return (
    <Screen
      hasDock={false}
      contentStyle={styles.content}
      onRefresh={refresh}
      header={
        <BackHeader
          title={WORKOUT_PLANS_COPY.title}
          onBack={onBack}
          right={
            <IconButton
              icon={Plus}
              tone="ghost"
              accessibilityLabel={WORKOUT_PLANS_COPY.newPlan}
              onPress={onNewPlan}
            />
          }
        />
      }
    >
      {renderContent()}
    </Screen>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    content: {
      gap: theme.spacing[5],
    },
    section: {
      gap: theme.spacing[2.5],
    },
    sectionTitle: {
      paddingHorizontal: theme.spacing[1],
    },
    row: {
      flexDirection: "row",
      gap: theme.spacing[4],
    },
    filler: {
      flex: 1,
    },
  }
})
