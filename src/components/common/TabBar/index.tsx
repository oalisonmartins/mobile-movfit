import * as Haptics from "expo-haptics"
import type { BottomTabBarProps } from "expo-router/tabs"
import { useState } from "react"
import {
  DOCK_SLOTS,
  Dock,
  MORE_ROUTES,
  useDockMetrics,
} from "@/components/common/Dock"
import { MoreDock } from "@/components/common/MoreDock"
import { MORE_ITEMS, MoreSheet } from "@/components/common/MoreSheet"

export const TabBar = ({
  state,
  emitter,
  navigateToTab,
}: BottomTabBarProps) => {
  const { itemWidth, moreButtonSize, gap } = useDockMetrics()

  const [moreOpen, setMoreOpen] = useState(false)

  const current = state.routes[state.index]?.name ?? "index"
  const active = moreOpen || MORE_ROUTES.includes(current) ? "more" : current

  const go = (name: string) => {
    if (name === "more") {
      Haptics.selectionAsync()
      setMoreOpen(open => !open)
      return
    }

    setMoreOpen(false)

    const route = state.routes.find(r => r.name === name)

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

    if (name !== current) {
      Haptics.selectionAsync()
    }

    navigateToTab(route.key)
  }

  return (
    <>
      <MoreSheet.Root visible={moreOpen} onClose={() => setMoreOpen(false)}>
        <MoreSheet.Scrim />
        <MoreSheet.Content>
          <MoreSheet.List items={MORE_ITEMS} activeRouteName={current} />
        </MoreSheet.Content>
      </MoreSheet.Root>

      <Dock.Root trailingInset={moreButtonSize + gap}>
        <Dock.Bar>
          <Dock.Pill active={active} itemWidth={itemWidth} />

          {DOCK_SLOTS.map(slot => (
            <Dock.Item
              key={slot.name}
              label={slot.label}
              icon={slot.icon}
              width={itemWidth}
              isActive={active === slot.name}
              onPress={() => go(slot.name)}
            />
          ))}
        </Dock.Bar>
      </Dock.Root>

      <MoreDock isOpen={moreOpen} onPress={() => go("more")} />
    </>
  )
}
