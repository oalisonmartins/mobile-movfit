import { Dumbbell, Plus } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { spacing } from "@/constants/theme"
import { IconButton } from "@/presentation/components/shared/button"
import {
  EmptyState,
  ErrorState,
  ScreenSkeleton,
} from "@/presentation/components/shared/feedback"
import { BackHeader, Screen } from "@/presentation/components/shared/layout"
import { NewFolderCell } from "@/presentation/components/shared/new-folder-cell"
import { PlanFolder } from "@/presentation/components/shared/plan-folder"
import { Text } from "@/presentation/components/shared/text"
import { WORKOUT_PLANS_COPY } from "@/presentation/copies/screens/workout-plans"
import type { WorkoutPlansState } from "@/presentation/hooks/screens/use-workout-plans"

const GRID_COLUMNS = 2

type Props = WorkoutPlansState

type PreviousFolder = WorkoutPlansState["previous"][number]

type GridCell = { kind: "folder"; folder: PreviousFolder } | { kind: "new" }

const toRows = (cells: GridCell[]) =>
  Array.from(
    { length: Math.ceil(cells.length / GRID_COLUMNS) },
    (_, rowIndex) =>
      cells.slice(
        rowIndex * GRID_COLUMNS,
        rowIndex * GRID_COLUMNS + GRID_COLUMNS,
      ),
  )

export const WorkoutPlansScreen = ({
  isPending,
  error,
  isEmpty,
  onBack,
  onNewPlan,
  current,
  previous,
  refresh,
}: Props) => {
  const cells: GridCell[] = [
    ...previous.map(folder => ({ kind: "folder" as const, folder })),
    { kind: "new" },
  ]

  const renderCell = (cell: GridCell) => {
    if (cell.kind === "new")
      return (
        <NewFolderCell
          key="new"
          label={WORKOUT_PLANS_COPY.newPlan}
          area="workout"
          onPress={onNewPlan}
        />
      )

    const { id, ...folder } = cell.folder

    return <PlanFolder key={id} size="sm" area="workout" {...folder} />
  }

  const renderContent = () => {
    if (isPending) return <ScreenSkeleton cards={2} />
    if (error) return <ErrorState message={error.message} onRetry={refresh} />
    if (isEmpty)
      return (
        <EmptyState
          icon={Dumbbell}
          title={WORKOUT_PLANS_COPY.empty.title}
          description={WORKOUT_PLANS_COPY.empty.description}
          actionLabel={WORKOUT_PLANS_COPY.empty.action}
          onAction={onNewPlan}
        />
      )

    return (
      <>
        {current ? (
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
        ) : null}
        <View style={styles.section}>
          {previous.length > 0 ? (
            <Text variant="label" tone="muted" style={styles.sectionTitle}>
              {WORKOUT_PLANS_COPY.describePrevious(previous.length)}
            </Text>
          ) : null}
          {toRows(cells).map(row => (
            <View
              key={row
                .map(cell => (cell.kind === "new" ? "new" : cell.folder.id))
                .join("-")}
              style={styles.row}
            >
              {row.map(renderCell)}
              {row.length < GRID_COLUMNS ? (
                <View style={styles.filler} />
              ) : null}
            </View>
          ))}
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

const styles = StyleSheet.create({
  content: {
    gap: spacing[5],
  },
  section: {
    gap: spacing[2.5],
  },
  sectionTitle: {
    paddingHorizontal: spacing[1],
  },
  row: {
    flexDirection: "row",
    gap: spacing[4],
  },
  filler: {
    flex: 1,
  },
})
