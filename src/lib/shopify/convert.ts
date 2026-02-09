import type { Money } from "@/lib/types";
import type { ShopifyMoney } from "@/lib/shopify/types";

export function shopifyMoneyToMoney(money: ShopifyMoney): Money {
  return {
    amount: Number.parseFloat(money.amount),
    currency: money.currencyCode,
  };
}

