import { Droplet } from "lucide-react-native"
import { EmptyState } from "@/components/common/Feedback"
import { HydrationLogWithEntries } from "@/types/hydration-log"
import { EntriesHistoryItem } from "./EntriesHistoryItem"

type Props = {
  hydrationLogs?: HydrationLogWithEntries[]
  range: {
    start: string
    end: string
  }
}

export const EntriesHistoryList = ({ hydrationLogs, range }: Props) => {
  const todayLog = hydrationLogs?.find(hydrationLog => {
    return hydrationLog.date.slice(0, 10) === range.end
  })

  const hydrationEntries = (todayLog?.hydrationEntries ?? []).sort((a, b) => {
    return b.consumedAt.localeCompare(a.consumedAt)
  })

  return hydrationEntries.length === 0 ? (
    <EmptyState
      variant="inline"
      icon={Droplet}
      title="Nenhum registro hoje. Comece com um copo d'água!"
    />
  ) : (
    hydrationEntries.map((hydrationEntry, i) => (
      <EntriesHistoryItem
        key={hydrationEntry.id}
        hydrationEntry={hydrationEntry}
        isFirst={i === 0}
      />
    ))
  )
}
