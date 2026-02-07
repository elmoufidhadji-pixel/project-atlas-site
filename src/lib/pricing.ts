import type { Money, SubscriptionPlanId } from "@/lib/types";

export function formatMoney(money: Money) {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: money.currency,
    maximumFractionDigits: 0,
  }).format(money.amount);
}

export function planLabel(plan: SubscriptionPlanId) {
  switch (plan) {
    case "monthly":
      return "Mensuel";
    case "annual":
      return "Annuel";
    case "triannual":
      return "3 ans";
    default: {
      const _exhaustive: never = plan;
      return _exhaustive;
    }
  }
}
