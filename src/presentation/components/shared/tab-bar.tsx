import * as Haptics from "expo-haptics"
import type { BottomTabBarProps } from "expo-router/tabs"
import { useUnistyles } from "react-native-unistyles"
import { QuickActionsSheet } from "@/presentation/components/screens/dashboard/quick-actions-sheet"
import { BottomSheet } from "@/presentation/components/shared/bottom-sheet"
import {
  DOCK_SLOTS,
  Dock,
  useDockMetrics,
} from "@/presentation/components/shared/dock"
import { QUICK_ACTIONS_COPY } from "@/presentation/copies/screens/quick-actions"
import useQuickActions from "@/presentation/hooks/use-quick-actions"

export const TabBar = ({
  state,
  emitter,
  navigateToTab,
}: BottomTabBarProps) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const { itemWidth, quickAddButtonSize, gap } = useDockMetrics()
  const quickActions = useQuickActions()

  const currentRouteName = state.routes[state.index]?.name ?? "index"
  const activeSlot =
    DOCK_SLOTS.find(slot => slot.name === currentRouteName) ?? DOCK_SLOTS[0]

  const goToTab = (name: string) => {
    const route = state.routes.find(tabRoute => tabRoute.name === name)

    if (!route) {
      return
    }

    const event = emitter.emit({
      type: "tabPress",
      target: route.key,
      canPreventDefault: true,
    })

    if (event.defaultPrevented) {
      return
    }

    if (name !== currentRouteName) {
      Haptics.selectionAsync()
    }

    navigateToTab(route.key)
  }

  const openQuickActions = () => {
    Haptics.selectionAsync()
    quickActions.open()
  }

  return (
    <>
      <Dock.Root trailingInset={quickAddButtonSize + gap}>
        <Dock.Bar>
          <Dock.Pill
            active={activeSlot.name}
            itemWidth={itemWidth}
            color={colors.area[activeSlot.area].soft}
          />

          {DOCK_SLOTS.map(slot => (
            <Dock.Item
              key={slot.name}
              label={slot.label}
              icon={slot.icon}
              area={slot.area}
              width={itemWidth}
              isActive={activeSlot.name === slot.name}
              onPress={() => goToTab(slot.name)}
            />
          ))}
        </Dock.Bar>
      </Dock.Root>

      <Dock.QuickAdd
        accessibilityLabel={QUICK_ACTIONS_COPY.openLabel}
        isExpanded={quickActions.isOpen}
        onPress={openQuickActions}
      />

      <BottomSheet
        isVisible={quickActions.isOpen}
        onClose={quickActions.close}
        title={QUICK_ACTIONS_COPY.title}
        isScrollable={false}
      >
        <QuickActionsSheet.Grid>
          <QuickActionsSheet.Action
            icon="search"
            area="diet"
            label={QUICK_ACTIONS_COPY.food.label}
            description={QUICK_ACTIONS_COPY.food.description}
            onPress={quickActions.onFoodPress}
          />

          <QuickActionsSheet.Action
            icon="play"
            area="workout"
            label={QUICK_ACTIONS_COPY.workout.label}
            description={QUICK_ACTIONS_COPY.workout.description(
              quickActions.nextWorkoutLetter,
            )}
            onPress={quickActions.onWorkoutPress}
          />

          <QuickActionsSheet.Action
            icon="scale"
            area="progress"
            label={QUICK_ACTIONS_COPY.weight.label}
            description={QUICK_ACTIONS_COPY.weight.description}
            onPress={quickActions.onWeightPress}
          />
        </QuickActionsSheet.Grid>

        <QuickActionsSheet.HydrationRow
          title={QUICK_ACTIONS_COPY.hydration.label}
          summary={quickActions.hydrationSummary}
          amountOptions={quickActions.hydrationAmountOptions}
          customLabel={QUICK_ACTIONS_COPY.hydration.custom}
          onAddAmount={quickActions.onAddHydration}
          onCustom={quickActions.onCustomHydrationPress}
        />
      </BottomSheet>
    </>
  )
}
