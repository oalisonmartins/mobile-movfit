import { Moon, Play, RotateCcw, Share } from "lucide-react-native"

import { StyleSheet } from "react-native-unistyles"
import { WorkoutHero } from "@/presentation/components/screens/workout/workout-hero"
import { WORKOUT_COPY } from "@/presentation/copies/screens/workout"
import type { WorkoutHeroState } from "@/presentation/hooks/screens/workout/use-workout"
import { Button } from "@/shared/components/button"

interface WorkoutDayHeroProps {
  hero: WorkoutHeroState
}

export function WorkoutDayHero({ hero }: WorkoutDayHeroProps) {
  if (hero.kind === "inProgress") {
    return (
      <WorkoutHero.Root icon={RotateCcw}>
        <WorkoutHero.Heading
          overline={WORKOUT_COPY.hero.inProgress}
          title={hero.title}
        />

        <WorkoutHero.Progress
          completed={hero.completedSets}
          total={hero.totalSets}
        />

        <Button
          label={WORKOUT_COPY.hero.resume}
          icon={RotateCcw}
          size="lg"
          isFullWidth
          onPress={hero.onResume}
        />
      </WorkoutHero.Root>
    )
  }

  if (hero.kind === "rest") {
    return (
      <WorkoutHero.Root icon={Moon}>
        <WorkoutHero.Heading
          overline={hero.overline}
          title={WORKOUT_COPY.hero.restTitle}
          description={WORKOUT_COPY.hero.restDescription}
        />

        {!!hero.nextLabel && (
          <WorkoutHero.Note>
            {WORKOUT_COPY.hero.describeNext(hero.nextLabel)}
          </WorkoutHero.Note>
        )}

        {!!hero.nextAction && (
          <Button
            label={hero.nextAction.label}
            variant="featured"
            size="lg"
            isFullWidth
            onPress={hero.nextAction.onPress}
          />
        )}
      </WorkoutHero.Root>
    )
  }

  return (
    <WorkoutHero.Root letter={hero.letter}>
      <WorkoutHero.Heading
        overline={hero.overline}
        title={hero.title}
        description={hero.isDone ? undefined : hero.description}
        isDone={hero.isDone}
      />

      <WorkoutHero.Stats>
        {hero.stats.map((stat, statIndex) => {
          return (
            <WorkoutHero.Stat
              key={stat.key}
              value={stat.value}
              label={stat.label}
              hasDivider={statIndex > 0}
            />
          )
        })}
      </WorkoutHero.Stats>

      <WorkoutHero.Actions>
        {hero.actions.map(action => {
          return (
            <Button
              key={action.label}
              label={action.label}
              icon={action.isPrimary ? Play : undefined}
              variant={action.isPrimary ? "primary" : "featured"}
              size="lg"
              accessibilityLabel={action.accessibilityLabel}
              style={styles.action}
              onPress={action.onPress}
            />
          )
        })}

        {!!hero.onShare && (
          <WorkoutHero.IconAction
            icon={Share}
            accessibilityLabel={WORKOUT_COPY.hero.share}
            onPress={hero.onShare}
          />
        )}
      </WorkoutHero.Actions>
    </WorkoutHero.Root>
  )
}

const styles = StyleSheet.create({
  action: {
    flexGrow: 1,
  },
})
