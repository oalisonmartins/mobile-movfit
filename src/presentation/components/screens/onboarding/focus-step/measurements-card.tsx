import type { FieldError, FieldErrorsImpl, Merge } from "react-hook-form"
import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { MUSCLE_LABELS } from "@/constants/labels"
import {
  ICON_TILE_RADIUS,
  ICON_TILE_SIZE,
} from "@/constants/onboarding/focus-step"
import { radii, sizes, spacing } from "@/constants/theme"
import { UNIT_LABELS } from "@/constants/units"
import type { UnitSystem } from "@/domain/enums/profile"
import type { EmphasizedMuscle } from "@/domain/enums/workout"
import { Icon } from "@/presentation/components/shared/icon"
import { UnitInput } from "@/presentation/components/shared/input"
import { Text } from "@/presentation/components/shared/text"
import { ONBOARDING_FOCUS_COPY } from "@/presentation/copies/screens/onboarding"
import type { BodyMeasurementsSchemaDraft } from "@/presentation/schemas/onboarding"

interface MeasurementsCardProps {
  muscles: EmphasizedMuscle[]
  value: BodyMeasurementsSchemaDraft
  unitSystem: UnitSystem
  errors?: Merge<FieldError, FieldErrorsImpl<BodyMeasurementsSchemaDraft>>
  onChange: (value: BodyMeasurementsSchemaDraft) => void
}

export const MeasurementsCard = ({
  muscles,
  value,
  unitSystem,
  errors,
  onChange,
}: MeasurementsCardProps) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const pinkTone = colors.tones.pink

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
          style={styles.iconTile}
        >
          <Icon name="ruler" size={sizes.icon.lg} color={pinkTone.dot} />
        </View>

        <View style={styles.texts}>
          <Text variant="panelTitle">
            {ONBOARDING_FOCUS_COPY.measurementsTitle}{" "}
            <Text variant="bodyStrong" tone="muted">
              {ONBOARDING_FOCUS_COPY.optional}
            </Text>
          </Text>

          <Text variant="sm" tone="secondary">
            {ONBOARDING_FOCUS_COPY.measurementsDescription}
          </Text>
        </View>
      </View>

      <View style={styles.fields}>
        {muscles.map(muscle => (
          <View key={muscle} style={styles.field}>
            <UnitInput
              label={MUSCLE_LABELS[muscle]}
              unit={UNIT_LABELS[unitSystem].length}
              placeholder={ONBOARDING_FOCUS_COPY.measurementPlaceholder}
              value={value[muscle] ?? ""}
              onChangeText={measurement =>
                onChange({ ...value, [muscle]: measurement })
              }
              error={errors?.[muscle]?.message}
            />
          </View>
        ))}
      </View>
    </View>
  )
}

const styles = StyleSheet.create(theme => ({
  card: {
    gap: spacing[3.5],
    paddingVertical: spacing[4],
    paddingHorizontal: spacing[3.5],
    borderRadius: radii.card,
    backgroundColor: theme.colors.surface.card,
  },
  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: spacing[3],
  },
  iconTile: {
    width: ICON_TILE_SIZE,
    height: ICON_TILE_SIZE,
    borderRadius: ICON_TILE_RADIUS,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.tones.pink.soft,
  },
  texts: {
    flex: 1,
    gap: spacing[0.5],
  },
  fields: {
    flexDirection: "row",
    gap: spacing[3.5],
  },
  field: {
    flex: 1,
  },
}))
