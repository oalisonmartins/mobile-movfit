import { type Href, router } from "expo-router"
import { useState } from "react"
import {
  GOAL_LABELS,
  WEEK_DAY_LABELS,
  WEEK_DAY_SHORT_LABELS,
} from "@/constants/labels"
import { WORKOUT_COPY } from "@/copies/screens/workout"
import { WEEK_DAYS, type WeekDay } from "@/enums/workout"
import { useMe } from "@/hooks/queries/user/use-me"
import { useActiveWorkoutPlan } from "@/hooks/queries/workout/use-active-workout-plan"
import { useWorkoutPlanDays } from "@/hooks/queries/workout/use-workout-plan-days"
import { useWorkoutPlans } from "@/hooks/queries/workout/use-workout-plans"
import { useWorkoutPreference } from "@/hooks/queries/workout/use-workout-preference"
import { useDailyProgress } from "@/hooks/use-daily-progress"
import { useWorkoutHistory } from "@/hooks/use-workout-history"
import { useWorkoutStreak } from "@/hooks/use-workout-streak"
import { useWorkoutSessionStore } from "@/stores/workout"
import type { WeekSplitDay, WeekTrailStatus } from "@/types/training-volume"
import type { WorkoutSession } from "@/types/workout-session"
import { formatDurationFromSeconds } from "@/utils/dates/format-duration-from-seconds"
import { getInitials } from "@/utils/get-initials"
import { buildWeekSplit } from "@/utils/workouts/build-week-split"
import { describeMuscles } from "@/utils/workouts/describe-muscles"
import { describeRelativeWeekDay } from "@/utils/workouts/describe-relative-week-day"
import { getTodayWeekDay } from "@/utils/workouts/get-today-week-day"
import { getWeekTrailStatus } from "@/utils/workouts/get-week-trail-status"
import { filterSessionsInWeek } from "@/utils/workouts/sessions/filter-sessions-in-week"

const SECONDS_PER_MINUTE = 60
const SESSION_DURATION_SPREAD_IN_MINUTES = 15

type HeroAction = {
  label: string
  isPrimary: boolean
  accessibilityLabel?: string
  onPress: () => void
}

type HeroStat = {
  key: string
  value: string
  label: string
}

export type WorkoutHeroState =
  | {
      kind: "inProgress"
      title: string
      completedSets: number
      totalSets: number
      onResume: () => void
    }
  | {
      kind: "rest"
      overline: string
      nextLabel: string | null
      nextAction: HeroAction | null
    }
  | {
      kind: "training"
      letter: string
      overline: string
      title: string
      description: string | undefined
      isDone: boolean
      stats: HeroStat[]
      actions: HeroAction[]
      onShare: (() => void) | undefined
    }

const TRAIL_STATUS_LABELS: Record<WeekTrailStatus, string | null> = {
  done: WORKOUT_COPY.trailStatus.done,
  missed: WORKOUT_COPY.trailStatus.missed,
  today: null,
  pending: null,
  rest: null,
}

const startWorkout = (workoutDayId: string) =>
  router.navigate({
    pathname: "/workout/execute",
    params: { day: workoutDayId },
  })

const useWorkout = () => {
  const plan = useActiveWorkoutPlan()
  const planDays = useWorkoutPlanDays(plan.data?.id ?? "")
  const plans = useWorkoutPlans()
  const preference = useWorkoutPreference()
  const history = useWorkoutHistory()
  const streak = useWorkoutStreak()
  const { data: me } = useMe()
  const dailyProgress = useDailyProgress()
  const activeSession = useWorkoutSessionStore(state => state.session)
  const today = getTodayWeekDay()
  const [selectedWeekDay, setSelectedWeekDay] = useState<WeekDay>(today)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const activePlan = plan.data ?? null
  const weekSplit = buildWeekSplit(planDays.data ?? [])
  const todayIndex = WEEK_DAYS.indexOf(today)
  const selectedIndex = WEEK_DAYS.indexOf(selectedWeekDay)
  const trainingDays = weekSplit.days.filter(day => day.workoutDay !== null)
  const completedCount = streak.week.filter(Boolean).length
  const weekSessions = filterSessionsInWeek(history)

  const statuses = weekSplit.days.map((day, dayIndex) =>
    getWeekTrailStatus({
      isTraining: day.workoutDay !== null,
      isCompleted: streak.week[dayIndex] ?? false,
      dayIndex,
      todayIndex,
    }),
  )

  const describeDayLabel = (weekDay: WeekDay) =>
    weekDay === today ? WORKOUT_COPY.today : WEEK_DAY_LABELS[weekDay]

  const findWeekSession = (day: WeekSplitDay): WorkoutSession | undefined =>
    weekSessions.find(
      session =>
        session.completedAt !== null &&
        session.workoutDayId === day.workoutDay?.id,
    )

  const openDayDetails = (workoutDayId: string) =>
    router.navigate({
      pathname: "/workout/day/[id]",
      params: { id: workoutDayId, planId: activePlan?.id ?? "" },
    })

  const findNextTrainingDay = (fromIndex: number) =>
    WEEK_DAYS.map(
      (_, offset) =>
        weekSplit.days[(fromIndex + offset + 1) % WEEK_DAYS.length],
    ).find(day => day?.workoutDay)

  const buildHero = (): WorkoutHeroState | null => {
    const day = weekSplit.days[selectedIndex]

    if (!day) return null

    const isToday = day.weekDay === today

    if (
      activeSession &&
      (isToday || day.workoutDay?.id === activeSession.workoutDayId)
    ) {
      const sets = activeSession.exercises.flatMap(exercise => exercise.sets)

      return {
        kind: "inProgress",
        title: activeSession.name,
        completedSets: sets.filter(
          workoutSet => workoutSet.completedAt !== null,
        ).length,
        totalSets: sets.length,
        onResume: () => startWorkout(activeSession.workoutDayId),
      }
    }

    const { workoutDay, letter } = day

    if (!workoutDay || !letter) {
      const nextDay = findNextTrainingDay(selectedIndex)

      return {
        kind: "rest",
        overline: describeDayLabel(day.weekDay),
        nextLabel: nextDay?.workoutDay
          ? `${nextDay.workoutDay.name}, ${describeRelativeWeekDay(nextDay.weekDay, today)}`
          : null,
        nextAction: nextDay?.letter
          ? {
              label: WORKOUT_COPY.hero.describeDetails(nextDay.letter),
              isPrimary: false,
              onPress: () => setSelectedWeekDay(nextDay.weekDay),
            }
          : null,
      }
    }

    const isDone = statuses[selectedIndex] === "done"
    const session = isDone ? findWeekSession(day) : undefined
    const dayLabel = describeDayLabel(day.weekDay)

    const buildActions = (): HeroAction[] => {
      if (isDone)
        return [
          session
            ? {
                label: WORKOUT_COPY.hero.summary,
                isPrimary: false,
                onPress: () =>
                  router.navigate({
                    pathname: "/workout/session/[id]",
                    params: { id: session.id },
                  }),
              }
            : {
                label: WORKOUT_COPY.hero.describeDetails(letter),
                isPrimary: false,
                onPress: () => openDayDetails(workoutDay.id),
              },
        ]

      return [
        ...(activeSession
          ? []
          : [
              {
                label: isToday
                  ? WORKOUT_COPY.hero.start
                  : WORKOUT_COPY.hero.startOther,
                isPrimary: isToday,
                onPress: () => startWorkout(workoutDay.id),
              },
            ]),
        {
          label: WORKOUT_COPY.hero.describeDetails(letter),
          isPrimary: false,
          onPress: () => openDayDetails(workoutDay.id),
        },
      ]
    }

    return {
      kind: "training",
      letter,
      overline: isDone
        ? WORKOUT_COPY.hero.describeDoneOverline(dayLabel, letter)
        : WORKOUT_COPY.hero.describeOverline(dayLabel, letter),
      title: workoutDay.name,
      description:
        day.focus.length > 0
          ? WORKOUT_COPY.hero.describeFocus(describeMuscles(day.focus))
          : undefined,
      isDone,
      stats: [
        {
          key: "exercises",
          value: String(workoutDay.exercises.length),
          label: WORKOUT_COPY.hero.describeExercises(
            workoutDay.exercises.length,
          ),
        },
        {
          key: "duration",
          value: formatDurationFromSeconds(
            workoutDay.estimatedDurationInSeconds,
          ),
          label: WORKOUT_COPY.hero.duration,
        },
        {
          key: "sets",
          value: String(day.totalSets),
          label: WORKOUT_COPY.hero.describeSets(day.totalSets),
        },
      ],
      actions: buildActions(),
      onShare: session
        ? () =>
            router.navigate({
              pathname: "/workout/session/[id]/share",
              params: { id: session.id },
            })
        : undefined,
    }
  }

  const buildNextWorkout = () => {
    const nextDay = findNextTrainingDay(todayIndex)

    if (!nextDay?.workoutDay || !nextDay.letter) return null

    const when = describeRelativeWeekDay(nextDay.weekDay, today)
    const workoutDayId = nextDay.workoutDay.id

    return {
      letter: nextDay.letter,
      label: WORKOUT_COPY.next.describeLabel(when),
      name: nextDay.workoutDay.name,
      accessibilityLabel: WORKOUT_COPY.next.describeAccessibility(
        nextDay.letter,
        nextDay.workoutDay.name,
        when,
      ),
      onPress: () => openDayDetails(workoutDayId),
    }
  }

  const describeEmptyState = () => {
    if (!preference.data) return WORKOUT_COPY.empty.fallback

    const minutes = Math.round(
      preference.data.availableTimePerDayInSeconds / SECONDS_PER_MINUTE,
    )

    return WORKOUT_COPY.empty.describe(
      preference.data.availableDaysPerWeek,
      Math.max(minutes - SESSION_DURATION_SPREAD_IN_MINUTES, 0),
      minutes + SESSION_DURATION_SPREAD_IN_MINUTES,
    )
  }

  const navigateFromMenu = (href: Href) => {
    setIsMenuOpen(false)
    router.navigate(href)
  }

  const refresh = () => {
    plan.refetch()
    planDays.refetch()
  }

  const planName = activePlan?.name || WORKOUT_COPY.defaultPlanName

  return {
    isPending: plan.isPending || (activePlan !== null && planDays.isPending),
    error: plan.error ?? planDays.error,
    isRefreshing: plan.isRefetching || planDays.isRefetching,
    refresh,
    hasPlan: activePlan !== null,
    header: {
      initials: getInitials(me.name ?? "") || "·",
      progress: dailyProgress.progress,
      onAvatarPress: () => router.push("/profile"),
      onEdit: activePlan
        ? () =>
            router.navigate({
              pathname: "/workout/editor",
              params: { planId: activePlan.id },
            })
        : undefined,
      onMore: activePlan ? () => setIsMenuOpen(true) : undefined,
    },
    summary: {
      eyebrow: activePlan
        ? WORKOUT_COPY.describeEyebrow(planName)
        : WORKOUT_COPY.eyebrow,
      title: activePlan
        ? WORKOUT_COPY.describeWeekProgress(completedCount, trainingDays.length)
        : undefined,
      streakDays: activePlan ? streak.currentStreakInDays : undefined,
    },
    trail: weekSplit.days.map((day, dayIndex) => {
      const status = statuses[dayIndex] ?? "rest"
      const isToday = dayIndex === todayIndex
      const dayLabel = `${WEEK_DAY_LABELS[day.weekDay]}${isToday ? WORKOUT_COPY.todaySuffix : ""}`
      const plannedLabel =
        day.workoutDay && day.letter
          ? WORKOUT_COPY.describeTrainingPlan(day.letter, day.workoutDay.name)
          : WORKOUT_COPY.rest

      return {
        key: day.weekDay,
        label: WEEK_DAY_SHORT_LABELS[day.weekDay],
        letter: day.letter,
        status,
        isToday,
        isSelected: day.weekDay === selectedWeekDay,
        accessibilityLabel: WORKOUT_COPY.describeTrailDay(
          dayLabel,
          plannedLabel,
          TRAIL_STATUS_LABELS[status],
        ),
        onPress: () => setSelectedWeekDay(day.weekDay),
      }
    }),
    hero: buildHero(),
    nextWorkout: buildNextWorkout(),
    emptyState: {
      description: describeEmptyState(),
      onGenerate: () => router.navigate("/workout/editor"),
      onScratch: () =>
        router.navigate({
          pathname: "/workout/editor",
          params: { isBlank: "true" },
        }),
      onPlans:
        (plans.data?.length ?? 0) > 0
          ? () => router.navigate("/workout/plans")
          : undefined,
    },
    menuSheet: {
      visible: isMenuOpen,
      title: planName,
      description: activePlan
        ? WORKOUT_COPY.menu.describeDescription(
            trainingDays.length,
            GOAL_LABELS[activePlan.goal],
          )
        : "",
      onClose: () => setIsMenuOpen(false),
      onOpenPlan: () =>
        navigateFromMenu({
          pathname: "/workout/plans/[id]",
          params: { id: activePlan?.id ?? "" },
        }),
      onOpenHistory: () => navigateFromMenu("/workout/history"),
      onOpenPlans: () => navigateFromMenu("/workout/plans"),
      onGenerate: () => navigateFromMenu("/workout/editor"),
      onOpenPreferences: () => navigateFromMenu("/profile/preferences"),
    },
  }
}

export type WorkoutState = ReturnType<typeof useWorkout>

export default useWorkout
