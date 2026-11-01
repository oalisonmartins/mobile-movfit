import { LinearGradient } from "expo-linear-gradient"
import { Check, ChevronDown, CreditCard, Crown } from "lucide-react-native"
import { useState } from "react"
import { Pressable, View } from "react-native"
import { toast } from "sonner-native"

import { FAQ } from "@/api/mocks"
import { AppTopbar } from "@/components/AppTopbar"
import { Button } from "@/components/Button"
import { ErrorState, InfoNote, ScreenSkeleton } from "@/components/Feedback"
import { SegmentedTabs } from "@/components/Input"
import { PageHeader, Screen } from "@/components/Layout"
import { Panel } from "@/components/Panel"
import { Text } from "@/components/Text"
import { useTheme } from "@/contexts/theme"
import { useSubscription } from "@/hooks/queries/subscription/use-subscription"
import type { Billing, SubscriptionPlan } from "@/types/subscription"
import { formatCurrency } from "@/utils/numbers/format-currency"

const BILLING = [
  { value: "monthly", label: "Mensal" },
  { value: "annual", label: "Anual" },
] as const

const RECOMMENDED = "pro"
const soon = () => toast("Pagamentos chegam em breve ao Movfit.")

export default function SubscriptionScreen() {
  const { colors, spacing, radii, sizes } = useTheme()
  const subscription = useSubscription()
  const [billing, setBilling] = useState<Billing>("annual")

  if (subscription.isPending) {
    return (
      <Screen header={<AppTopbar />}>
        <ScreenSkeleton cards={3} />
      </Screen>
    )
  }
  if (subscription.isError) {
    return (
      <Screen header={<AppTopbar />}>
        <ErrorState message={subscription.error.message} onRetry={() => subscription.refetch()} />
      </Screen>
    )
  }

  const { plans, currentPlanId } = subscription.data
  const current = plans.find(p => p.id === currentPlanId)

  return (
    <Screen header={<AppTopbar />}>
      <PageHeader eyebrow="Assinatura" title="Escolha seu plano" />

      <Panel.Container>
        <View style={{ flexDirection: "row", alignItems: "center", gap: spacing[3] }}>
          <View
            style={{
              width: sizes.iconBox.md,
              height: sizes.iconBox.md,
              borderRadius: radii.lg,
              backgroundColor: colors.badge.current.background,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Crown size={sizes.icon.lg} color={colors.badge.current.text} />
          </View>
          <View style={{ flex: 1 }}>
            <Text variant="captionStrong" tone="muted">
              Plano atual
            </Text>
            <Text variant="panelTitle">{current?.name ?? "Gratuito"}</Text>
          </View>
        </View>
        <Button label="Gerenciar pagamento" icon={CreditCard} variant="outline" onPress={soon} />
      </Panel.Container>

      <View style={{ flexDirection: "row", alignItems: "center", gap: spacing[3] }}>
        <SegmentedTabs options={[...BILLING]} value={billing} onChange={setBilling} />
        <View
          style={{
            paddingHorizontal: spacing[2],
            paddingVertical: spacing[1],
            borderRadius: radii.full,
            backgroundColor: colors.plan.discountBadge.background,
          }}
        >
          <Text variant="micro" color={colors.plan.discountBadge.text}>
            até 33% off no anual
          </Text>
        </View>
      </View>

      {plans.map(plan => (
        <PlanCard
          key={plan.id}
          plan={plan}
          billing={billing}
          current={plan.id === currentPlanId}
          recommended={plan.id === RECOMMENDED}
        />
      ))}

      <InfoNote>Você pode cancelar quando quiser e mantém o acesso até o fim do período pago.</InfoNote>

      <Panel.Container>
        <Panel.Header title="Perguntas frequentes" />

        {FAQ.map((item, i) => (
          <FaqItem key={item.question} question={item.question} answer={item.answer} first={i === 0} />
        ))}
      </Panel.Container>
    </Screen>
  )
}

function PlanCard({
  plan,
  billing,
  current,
  recommended,
}: {
  plan: SubscriptionPlan
  billing: Billing
  current: boolean
  recommended: boolean
}) {
  const { colors, radii, spacing, sizes, shadows, gradients } = useTheme()
  const p = recommended ? colors.plan.recommended : current ? colors.plan.current : colors.plan.default
  const price = plan.price[billing]

  return (
    <View
      style={[
        {
          backgroundColor: p.background,
          borderRadius: radii["2xl"],
          borderWidth: current || recommended ? 1.5 : 1,
          borderColor: p.border,
          padding: sizes.panel.padding,
          gap: spacing[3],
        },
        recommended ? shadows.glow : shadows.card,
      ]}
    >
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: spacing[2] }}>
        <Text variant="sectionTitle" color={p.title}>
          {plan.name}
        </Text>
        {current ? (
          <View
            style={{
              paddingHorizontal: spacing[2],
              paddingVertical: 3,
              borderRadius: radii.full,
              backgroundColor: colors.badge.current.background,
            }}
          >
            <Text variant="micro" color={colors.badge.current.text}>
              Plano atual
            </Text>
          </View>
        ) : recommended ? (
          <LinearGradient
            colors={colors.badge.recommended.gradient}
            start={gradients.brandAngle.start}
            end={gradients.brandAngle.end}
            style={{ paddingHorizontal: spacing[2], paddingVertical: 3, borderRadius: radii.full }}
          >
            <Text variant="micro" color={colors.badge.recommended.text}>
              {plan.badge ?? "Recomendado"}
            </Text>
          </LinearGradient>
        ) : null}
      </View>
      <Text variant="sm" color={p.text}>
        {plan.tagline}
      </Text>
      <View>
        <View style={{ flexDirection: "row", alignItems: "baseline", gap: spacing[1] }}>
          <Text variant="price" color={p.title}>
            {price === 0 ? "Grátis" : formatCurrency(price)}
          </Text>
          {price > 0 ? (
            <Text variant="sm" color={p.text}>
              /mês
            </Text>
          ) : null}
        </View>
        {price > 0 && billing === "annual" ? (
          <Text variant="caption" color={p.text}>
            Cobrado anualmente
          </Text>
        ) : null}
      </View>
      <View style={{ gap: spacing[2] }}>
        {plan.features.map(f => (
          <View key={f} style={{ flexDirection: "row", gap: spacing[2] }}>
            <Check size={sizes.icon.sm} color={p.check} strokeWidth={2.6} />
            <Text variant="sm" color={p.text} style={{ flex: 1 }}>
              {f}
            </Text>
          </View>
        ))}
      </View>
      {current ? (
        <View
          style={{
            height: sizes.button.default,
            borderRadius: radii.card,
            backgroundColor: colors.plan.current.buttonBackground,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Text variant="bodyStrong" color={colors.plan.current.buttonText}>
            Seu plano
          </Text>
        </View>
      ) : recommended ? (
        <Button label={`Assinar ${plan.name}`} variant="glow" onPress={soon} />
      ) : (
        <Button label={`Assinar ${plan.name}`} variant="outline" onPress={soon} />
      )}
    </View>
  )
}

function FaqItem({ question, answer, first }: { question: string; answer: string; first: boolean }) {
  const { colors, spacing, sizes } = useTheme()
  const f = colors.plan.faq
  const [open, setOpen] = useState(false)
  return (
    <View style={{ borderTopWidth: first ? 0 : 1, borderTopColor: f.divider }}>
      <Pressable
        onPress={() => setOpen(o => !o)}
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
        style={{ flexDirection: "row", alignItems: "center", gap: spacing[3], minHeight: 52 }}
      >
        <Text variant="bodyStrong" color={f.question} style={{ flex: 1 }}>
          {question}
        </Text>
        <ChevronDown
          size={sizes.icon.md}
          color={f.chevron}
          style={{ transform: [{ rotate: open ? "180deg" : "0deg" }] }}
        />
      </Pressable>
      {open ? (
        <Text variant="sm" color={f.answer} style={{ paddingBottom: spacing[3] }}>
          {answer}
        </Text>
      ) : null}
    </View>
  )
}
