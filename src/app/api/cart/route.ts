import { NextResponse } from "next/server";

import { getCart } from "@/lib/shopify/cart";
import { isShopifyConfigured } from "@/lib/shopify/config";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!isShopifyConfigured()) {
    return NextResponse.json({ totalQuantity: 0 });
  }

  const cart = await getCart();
  return NextResponse.json({ totalQuantity: cart?.totalQuantity ?? 0 });
}
