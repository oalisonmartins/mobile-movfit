import { Moon, Play, RotateCcw, Share } from "lucide-react-native"
import { StyleSheet } from "react-native"
import { Button } from "@/components/common/Button"
import { WorkoutHero } from "@/components/screens/workout/WorkoutHero"
import { WORKOUT_COPY } from "@/copies/screens/workout"
import type { WorkoutHeroState } from "@/hooks/screens/use-workout"

type Props = {
  hero: WorkoutHeroState
}

export const WorkoutDayHero = ({ hero }: Props) => {
  if (hero.kind === "inProgress")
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
          fullWidth
          onPress={hero.onResume}
        />
      </WorkoutHero.Root>
    )

  if (hero.kind === "rest")
    return (
      <WorkoutHero.Root icon={Moon}>
        <WorkoutHero.Heading
          overline={hero.overline}
          title={WORKOUT_COPY.hero.restTitle}
          description={WORKOUT_COPY.hero.restDescription}
        />
        {hero.nextLabel ? (
          <WorkoutHero.Note>
            {WORKOUT_COPY.hero.describeNext(hero.nextLabel)}
          </WorkoutHero.Note>
        ) : null}
        {hero.nextAction ? (
          <Button
            label={hero.nextAction.label}
            variant="featured"
            size="lg"
            fullWidth
            onPress={hero.nextAction.onPress}
          />
        ) : null}
      </WorkoutHero.Root>
    )

  return (
    <WorkoutHero.Root letter={hero.letter}>
      <WorkoutHero.Heading
        overline={hero.overline}
        title={hero.title}
        description={hero.isDone ? undefined : hero.description}
        isDone={hero.isDone}
      />
      <WorkoutHero.Stats>
        {hero.stats.map((stat, statIndex) => (
          <WorkoutHero.Stat
            key={stat.key}
            value={stat.value}
            label={stat.label}
            hasDivider={statIndex > 0}
          />
        ))}
      </WorkoutHero.Stats>
      <WorkoutHero.Actions>
        {hero.actions.map(action => (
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
        ))}
        {hero.onShare ? (
          <WorkoutHero.IconAction
            icon={Share}
            accessibilityLabel={WORKOUT_COPY.hero.share}
            onPress={hero.onShare}
          />
        ) : null}
      </WorkoutHero.Actions>
    </WorkoutHero.Root>
  )
}

const styles = StyleSheet.create({
  action: {
    flexGrow: 1,
  },
})
