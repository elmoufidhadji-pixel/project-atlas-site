import { NextResponse } from "next/server";

import { isShopifyConfigured } from "@/lib/shopify/config";
import { ShopifyStorefrontError, storefrontFetch } from "@/lib/shopify/storefront";

export const dynamic = "force-dynamic";

export async function GET() {
  const token = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN ?? "";
  const tokenPrefix = token.includes("_") ? `${token.split("_")[0]}_` : "";
  const storeDomain = process.env.SHOPIFY_STORE_DOMAIN ?? "";
  const apiVersion = process.env.SHOPIFY_STOREFRONT_API_VERSION ?? "2024-10";

  if (!isShopifyConfigured()) {
    return NextResponse.json({
      ok: false,
      configured: false,
      hasStoreDomain: Boolean(process.env.SHOPIFY_STORE_DOMAIN),
      hasStorefrontToken: Boolean(token),
      tokenPrefix,
      hint:
        tokenPrefix === "shpss_"
          ? "Token looks like an Admin app API secret (shpss_...). For headless storefront, generate a Storefront API access token in Shopify Admin > Apps > Develop apps > (your app) > Storefront API."
          : undefined,
    });
  }

  try {
    const data = await storefrontFetch<{ shop: { name: string } }>({
      query: /* GraphQL */ `
        query Health {
          shop {
            name
          }
        }
      `,
      cache: "no-store",
    });

    return NextResponse.json({ ok: true, configured: true, shopName: data.shop.name });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    const isUnauthorized = message.includes("(401)");
    const details =
      err instanceof ShopifyStorefrontError
        ? {
            storefrontErrors: err.errors.map((e) => e.message).filter(Boolean),
          }
        : undefined;

    return NextResponse.json(
      {
        ok: false,
        configured: true,
        storeDomain,
        apiVersion,
        tokenPrefix,
        error: message,
        ...details,
        hint:
          tokenPrefix === "shpss_"
            ? "You are using an Admin app secret (shpss_...). Replace it with a Storefront API access token."
            : isUnauthorized
              ? "401 Unauthorized usually means the Storefront token is wrong/revoked or belongs to another store. Regenerate a Storefront API access token for this store."
              : undefined,
      },
      { status: 500 },
    );
  }
}
