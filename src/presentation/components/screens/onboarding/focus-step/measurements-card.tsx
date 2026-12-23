import type { FieldError, FieldErrorsImpl, Merge } from "react-hook-form"
import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import type { UnitSystem } from "@/application/adapters/profile"
import { UNIT_LABELS } from "@/application/adapters/units"
import type { EmphasizedMuscle } from "@/application/adapters/workout"
import { MUSCLE_LABELS } from "@/presentation/constants/labels"
import {
  ICON_TILE_RADIUS,
  ICON_TILE_SIZE,
} from "@/presentation/constants/onboarding/focus-step"
import { ONBOARDING_FOCUS_COPY } from "@/presentation/copies/screens/onboarding"
import type { DraftBodyMeasurementsSchema } from "@/presentation/schemas/onboarding"
import { Icon } from "@/shared/components/icon"
import { UnitInput } from "@/shared/components/input"
import { Text } from "@/shared/components/text"
import { radii, sizes, spacing } from "@/shared/theme"

interface MeasurementsCardProps {
  muscles: EmphasizedMuscle[]
  value: DraftBodyMeasurementsSchema
  unitSystem: UnitSystem
  errors?: Merge<FieldError, FieldErrorsImpl<DraftBodyMeasurementsSchema>>
  onChange: (value: DraftBodyMeasurementsSchema) => void
}

export function MeasurementsCard({
  muscles,
  value,
  unitSystem,
  errors,
  onChange,
}: MeasurementsCardProps) {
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
        {muscles.map(muscle => {
          return (
            <View key={muscle} style={styles.field}>
              <UnitInput
                label={MUSCLE_LABELS[muscle]}
                unit={UNIT_LABELS[unitSystem].length}
                placeholder={ONBOARDING_FOCUS_COPY.measurementPlaceholder}
                value={value[muscle] ?? ""}
                onChangeText={measurement => {
                  onChange({ ...value, [muscle]: measurement })
                }}
                error={errors?.[muscle]?.message}
              />
            </View>
          )
        })}
      </View>
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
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
  }
})
