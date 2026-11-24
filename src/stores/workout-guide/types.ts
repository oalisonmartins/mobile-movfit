type WorkoutGuideStoreState = {
  hasSeenGuide: boolean
}

type WorkoutGuideStoreActions = {
  markGuideAsSeen: () => void
}

export interface WorkoutGuideStore {
  state: WorkoutGuideStoreState
  actions: WorkoutGuideStoreActions
}
