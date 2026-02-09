import { getShopifyConfig } from "@/lib/shopify/config";

type StorefrontError = { message: string; locations?: unknown; path?: unknown };

export class ShopifyStorefrontError extends Error {
  readonly errors: StorefrontError[];

  constructor(message: string, errors: StorefrontError[]) {
    super(message);
    this.name = "ShopifyStorefrontError";
    this.errors = errors;
  }
}

export async function storefrontFetch<TResult>({
  query,
  variables,
  cache = "force-cache",
  revalidate,
}: {
  query: string;
  variables?: Record<string, unknown>;
  cache?: RequestCache;
  revalidate?: number;
}): Promise<TResult> {
  const { storeDomain, storefrontToken, apiVersion } = getShopifyConfig();

  const res = await fetch(`https://${storeDomain}/api/${apiVersion}/graphql.json`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": storefrontToken,
    },
    body: JSON.stringify({ query, variables }),
    cache,
    next: typeof revalidate === "number" ? { revalidate } : undefined,
  });

  const json = (await res.json()) as {
    data?: TResult;
    errors?: StorefrontError[];
  };

  if (!res.ok || json.errors?.length) {
    throw new ShopifyStorefrontError(
      `Shopify Storefront API error (${res.status})`,
      json.errors ?? [{ message: "Unknown error" }],
    );
  }

  if (!json.data) {
    throw new ShopifyStorefrontError("Shopify Storefront API error (empty data)", [
      { message: "Empty data" },
    ]);
  }

  return json.data;
}

