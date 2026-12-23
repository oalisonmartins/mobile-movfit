import { Plus, Salad } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { MacroSplitBar } from "@/presentation/components/macro-split-bar"
import { DIET_HISTORY_COPY } from "@/presentation/copies/screens/diet-history"
import type { UseDietHistoryReturn } from "@/presentation/hooks/screens/diet/use-diet-history"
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
import { spacing } from "@/shared/theme"

const GRID_COLUMNS = 2

interface DietHistoryScreenProps extends UseDietHistoryReturn {}

type PreviousFolder = UseDietHistoryReturn["previous"][number]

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

export function DietHistoryScreen({
  isPending,
  error,
  isEmpty,
  onBack,
  onNewDiet,
  current,
  previous,
  refresh,
}: DietHistoryScreenProps) {
  const cells: GridCell[] = [
    ...previous.map(folder => {
      return { kind: "folder" as const, folder }
    }),
    { kind: "new" },
  ]

  function renderCell(cell: GridCell) {
    if (cell.kind === "new") {
      return (
        <NewFolderCell
          key="new"
          label={DIET_HISTORY_COPY.newDiet}
          area="diet"
          onPress={onNewDiet}
        />
      )
    }

    const { id, mealsLabel, macroGrams, ...folder } = cell.folder

    return (
      <PlanFolder key={id} size="sm" area="diet" {...folder}>
        <MacroSplitBar macroGrams={macroGrams} />
      </PlanFolder>
    )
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
          icon={Salad}
          tone="success"
          title={DIET_HISTORY_COPY.empty.title}
          description={DIET_HISTORY_COPY.empty.description}
          actionLabel={DIET_HISTORY_COPY.empty.action}
          onAction={onNewDiet}
        />
      )
    }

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
              activeLabel={current.activeLabel}
              onPress={current.onPress}
            >
              <MacroSplitBar macroGrams={current.macroGrams} />
            </PlanFolder>
          </View>
        ) : null}
        <View style={styles.section}>
          {previous.length > 0 ? (
            <Text variant="label" tone="muted" style={styles.sectionTitle}>
              {DIET_HISTORY_COPY.describePrevious(previous.length)}
            </Text>
          ) : null}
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
                {row.length < GRID_COLUMNS ? (
                  <View style={styles.filler} />
                ) : null}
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
