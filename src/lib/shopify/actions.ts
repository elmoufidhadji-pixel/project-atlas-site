"use server";

import { revalidatePath } from "next/cache";

import { cartLinesAdd, cartLinesRemove, cartLinesUpdate } from "@/lib/shopify/cart";

function toInt(value: unknown, fallback: number) {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(1, Math.min(99, Math.floor(n)));
}

export async function shopifyAddToCartAction(formData: FormData) {
  const variantId = String(formData.get("variantId") ?? "");
  const quantity = toInt(formData.get("quantity"), 1);
  if (!variantId) return;

  await cartLinesAdd({ merchandiseId: variantId, quantity });
  revalidatePath("/cart");
}

export async function shopifyUpdateCartLineQtyAction(formData: FormData) {
  const lineId = String(formData.get("lineId") ?? "");
  const quantity = toInt(formData.get("quantity"), 1);
  if (!lineId) return;

  await cartLinesUpdate({ lineId, quantity });
  revalidatePath("/cart");
}

export async function shopifyRemoveCartLineAction(formData: FormData) {
  const lineId = String(formData.get("lineId") ?? "");
  if (!lineId) return;

  await cartLinesRemove({ lineId });
  revalidatePath("/cart");
}

