import { type Href, router } from "expo-router"
import { useState } from "react"
import {
  buildWeekSplit,
  getWeekTrailStatus,
} from "@/application/adapters/workout"
import { getTodayWeekDay } from "@/application/helpers/workouts/get-today-week-day"
import { filterSessionsInWeek } from "@/application/helpers/workouts/sessions/filter-sessions-in-week"
import { useGetMe } from "@/application/hooks/data/user/use-get-me"
import { useGetActiveWorkoutPlan } from "@/application/hooks/data/workout/use-get-active-workout-plan"
import { useGetWorkoutPlanDays } from "@/application/hooks/data/workout/use-get-workout-plan-days"
import { useGetWorkoutPlans } from "@/application/hooks/data/workout/use-get-workout-plans"
import { refetchEnabledQueries } from "@/application/lib/query/refetch-enabled-queries"
import { useWorkoutSession } from "@/application/stores/workout-session"
import { GOAL_LABELS } from "@/presentation/constants/labels"
import { WORKOUT_COPY } from "@/presentation/copies/screens/workout"
import { describeMuscles } from "@/presentation/helpers/workouts/describe-muscles"
import { describeRelativeWeekDay } from "@/presentation/helpers/workouts/describe-relative-week-day"
import { useDailyProgress } from "@/presentation/hooks/use-daily-progress"
import { useWorkoutHistory } from "@/presentation/hooks/use-workout-history"
import { useWorkoutStreak } from "@/presentation/hooks/use-workout-streak"
import {
  WEEK_DAY_LABELS,
  WEEK_DAY_SHORT_LABELS,
} from "@/shared/constants/week-day-labels"
import type {
  WeekSplitDay,
  WeekTrailStatus,
  WorkoutSession,
} from "@/shared/contracts/workout"
import { WEEK_DAYS, type WeekDay } from "@/shared/enums/week-day"
import { formatDurationFromSeconds } from "@/shared/helpers/dates/format-duration-from-seconds"
import { getInitials } from "@/shared/helpers/user/get-initials"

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
      kind: "workout"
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

function startWorkout(workoutDayId: string) {
  router.navigate({
    pathname: "/workout/execute",
    params: { day: workoutDayId },
  })
}

export type UseWorkoutReturn = ReturnType<typeof useWorkout>

export function useWorkout() {
  const plan = useGetActiveWorkoutPlan()
  const planDays = useGetWorkoutPlanDays(plan.data?.id ?? "")
  const plans = useGetWorkoutPlans()
  const history = useWorkoutHistory()
  const streak = useWorkoutStreak()
  const { data: me } = useGetMe()
  const dailyProgress = useDailyProgress()
  const activeSession = useWorkoutSession(({ state }) => {
    return state.session
  })
  const today = getTodayWeekDay()
  const [selectedWeekDay, setSelectedWeekDay] = useState<WeekDay>(today)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const activePlan = plan.data ?? null
  const weekSplit = buildWeekSplit(planDays.data ?? [])
  const todayIndex = WEEK_DAYS.indexOf(today)
  const selectedIndex = WEEK_DAYS.indexOf(selectedWeekDay)
  const workoutDays = weekSplit.days.filter(day => {
    return day.workoutDay !== null
  })
  const completedCount = streak.week.filter(Boolean).length
  const weekSessions = filterSessionsInWeek(history)

  const statuses = weekSplit.days.map((day, dayIndex) => {
    return getWeekTrailStatus({
      isWorkoutDay: day.workoutDay !== null,
      isCompleted: streak.week[dayIndex] ?? false,
      dayIndex,
      todayIndex,
    })
  })

  function describeDayLabel(weekDay: WeekDay) {
    return weekDay === today ? WORKOUT_COPY.today : WEEK_DAY_LABELS[weekDay]
  }

  function findWeekSession(day: WeekSplitDay): WorkoutSession | undefined {
    return weekSessions.find(session => {
      return (
        session.completedAt !== null &&
        session.workoutDayId === day.workoutDay?.id
      )
    })
  }

  function openDayDetails(workoutDayId: string) {
    router.navigate({
      pathname: "/workout/day/[id]",
      params: { id: workoutDayId, planId: activePlan?.id ?? "" },
    })
  }

  function findNextWorkoutDay(fromIndex: number) {
    return WEEK_DAYS.map((_, offset) => {
      return weekSplit.days[(fromIndex + offset + 1) % WEEK_DAYS.length]
    }).find(day => {
      return day?.workoutDay
    })
  }

  function buildHero(): WorkoutHeroState | null {
    const day = weekSplit.days[selectedIndex]

    if (!day) {
      return null
    }

    const isToday = day.weekDay === today

    if (
      activeSession &&
      (isToday || day.workoutDay?.id === activeSession.workoutDayId)
    ) {
      const sets = activeSession.exercises.flatMap(exercise => {
        return exercise.sets
      })

      return {
        kind: "inProgress",
        title: activeSession.name,
        completedSets: sets.filter(workoutSet => {
          return workoutSet.completedAt !== null
        }).length,
        totalSets: sets.length,
        onResume: () => {
          startWorkout(activeSession.workoutDayId)
        },
      }
    }

    const { workoutDay, letter } = day

    if (!workoutDay || !letter) {
      const nextDay = findNextWorkoutDay(selectedIndex)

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
              onPress: () => {
                setSelectedWeekDay(nextDay.weekDay)
              },
            }
          : null,
      }
    }

    const isDone = statuses[selectedIndex] === "done"
    const session = isDone ? findWeekSession(day) : undefined
    const dayLabel = describeDayLabel(day.weekDay)

    function buildActions(letter: string, workoutDayId: string): HeroAction[] {
      if (isDone) {
        return [
          session
            ? {
                label: WORKOUT_COPY.hero.summary,
                isPrimary: false,
                onPress: () => {
                  router.navigate({
                    pathname: "/workout/session/[id]",
                    params: { id: session.id },
                  })
                },
              }
            : {
                label: WORKOUT_COPY.hero.describeDetails(letter),
                isPrimary: false,
                onPress: () => {
                  openDayDetails(workoutDayId)
                },
              },
        ]
      }

      return [
        ...(activeSession
          ? []
          : [
              {
                label: isToday
                  ? WORKOUT_COPY.hero.start
                  : WORKOUT_COPY.hero.startOther,
                isPrimary: isToday,
                onPress: () => {
                  startWorkout(workoutDayId)
                },
              },
            ]),
        {
          label: WORKOUT_COPY.hero.describeDetails(letter),
          isPrimary: false,
          onPress: () => {
            openDayDetails(workoutDayId)
          },
        },
      ]
    }

    return {
      kind: "workout",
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
      actions: buildActions(letter, workoutDay.id),
      onShare: session
        ? () => {
            router.navigate({
              pathname: "/workout/session/[id]/share",
              params: { id: session.id },
            })
          }
        : undefined,
    }
  }

  function buildNextWorkout() {
    const nextDay = findNextWorkoutDay(todayIndex)

    if (!nextDay?.workoutDay || !nextDay.letter) {
      return null
    }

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
      onPress: () => {
        openDayDetails(workoutDayId)
      },
    }
  }

  function navigateFromMenu(href: Href) {
    setIsMenuOpen(false)
    router.navigate(href)
  }

  const planName = activePlan?.name || WORKOUT_COPY.defaultPlanName

  return {
    isPending: plan.isPending || (activePlan !== null && planDays.isPending),
    error: plan.error ?? planDays.error,
    isRefreshing: plan.isRefetching || planDays.isRefetching,
    refresh: () => {
      return refetchEnabledQueries([plan, planDays])
    },
    hasPlan: activePlan !== null,
    header: {
      initials: getInitials(me.name ?? "") || "·",
      progress: dailyProgress.progress,
      onAvatarPress: () => {
        router.push("/profile")
      },
      onEdit: activePlan
        ? () => {
            router.navigate({
              pathname: "/workout/editor",
              params: { planId: activePlan.id },
            })
          }
        : undefined,
      onMore: activePlan
        ? () => {
            setIsMenuOpen(true)
          }
        : undefined,
    },
    summary: {
      eyebrow: activePlan
        ? WORKOUT_COPY.describeEyebrow(planName)
        : WORKOUT_COPY.eyebrow,
      title: activePlan
        ? WORKOUT_COPY.describeWeekProgress(completedCount, workoutDays.length)
        : undefined,
      streakDays: activePlan ? streak.currentStreakInDays : undefined,
    },
    trail: weekSplit.days.map((day, dayIndex) => {
      const status = statuses[dayIndex] ?? "rest"
      const isToday = dayIndex === todayIndex
      const dayLabel = `${WEEK_DAY_LABELS[day.weekDay]}${isToday ? WORKOUT_COPY.todaySuffix : ""}`
      const plannedLabel =
        day.workoutDay && day.letter
          ? WORKOUT_COPY.describeWorkoutPlan(day.letter, day.workoutDay.name)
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
        onPress: () => {
          setSelectedWeekDay(day.weekDay)
        },
      }
    }),
    hero: buildHero(),
    nextWorkout: buildNextWorkout(),
    emptyState: {
      onScratch: () => {
        router.navigate("/workout/generate")
      },
      onPlans:
        (plans.data?.length ?? 0) > 0
          ? () => {
              router.navigate("/workout/plans")
            }
          : undefined,
    },
    menuSheet: {
      isVisible: isMenuOpen,
      title: planName,
      description: activePlan
        ? WORKOUT_COPY.menu.describeDescription(
            workoutDays.length,
            GOAL_LABELS[activePlan.goal],
          )
        : "",
      onClose: () => {
        setIsMenuOpen(false)
      },
      onOpenPlan: () => {
        navigateFromMenu({
          pathname: "/workout/plans/[id]",
          params: { id: activePlan?.id ?? "" },
        })
      },
      onOpenHistory: () => {
        navigateFromMenu("/workout/history")
      },
      onOpenPlans: () => {
        navigateFromMenu("/workout/plans")
      },
      onOpenPreferences: () => {
        navigateFromMenu("/profile/preferences")
      },
    },
  }
}
