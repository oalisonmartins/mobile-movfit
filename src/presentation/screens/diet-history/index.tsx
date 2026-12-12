import { Plus, Salad } from "lucide-react-native"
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
import { DIET_HISTORY_COPY } from "@/presentation/copies/screens/diet-history"
import type { DietHistoryState } from "@/presentation/hooks/screens/use-diet-history"

const GRID_COLUMNS = 2

type Props = DietHistoryState

type PreviousFolder = DietHistoryState["previous"][number]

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

export const DietHistoryScreen = ({
  isPending,
  error,
  isEmpty,
  onBack,
  onNewDiet,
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
          label={DIET_HISTORY_COPY.newDiet}
          area="diet"
          onPress={onNewDiet}
        />
      )

    const { id, mealsLabel, ...folder } = cell.folder

    return <PlanFolder key={id} size="sm" area="diet" {...folder} />
  }

  const renderContent = () => {
    if (isPending) return <ScreenSkeleton cards={2} />
    if (error) return <ErrorState message={error.message} onRetry={refresh} />
    if (isEmpty)
      return (
        <EmptyState
          icon={Salad}
          tone="success"
          title={DIET_HISTORY_COPY.empty.title}
          description={DIET_HISTORY_COPY.empty.description}
          actionLabel={DIET_HISTORY_COPY.empty.action}
          onAction={onNewDiet}
        />
      )

    return (
      <>
        {current ? (
          <View style={styles.section}>
            <Text variant="label" tone="muted" style={styles.sectionTitle}>
              {DIET_HISTORY_COPY.current}
            </Text>
            <PlanFolder
              size="lg"
              area="diet"
              name={current.name}
              value={current.value}
              meta={current.meta}
              sheets={current.sheets}
              macroGrams={current.macroGrams}
              activeLabel={current.activeLabel}
              onPress={current.onPress}
            />
          </View>
        ) : null}
        <View style={styles.section}>
          {previous.length > 0 ? (
            <Text variant="label" tone="muted" style={styles.sectionTitle}>
              {DIET_HISTORY_COPY.describePrevious(previous.length)}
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
          title={DIET_HISTORY_COPY.title}
          onBack={onBack}
          right={
            <IconButton
              icon={Plus}
              tone="ghost"
              accessibilityLabel={DIET_HISTORY_COPY.newDiet}
              onPress={onNewDiet}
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
