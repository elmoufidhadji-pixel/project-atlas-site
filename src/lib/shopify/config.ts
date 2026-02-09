export type ShopifyConfig = {
  storeDomain: string;
  storefrontToken: string;
  apiVersion: string;
};

export function isShopifyConfigured() {
  return Boolean(process.env.SHOPIFY_STORE_DOMAIN && process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN);
}

function requiredEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing env var: ${name}`);
  return value;
}

export function getShopifyConfig(): ShopifyConfig {
  return {
    storeDomain: requiredEnv("SHOPIFY_STORE_DOMAIN"),
    storefrontToken: requiredEnv("SHOPIFY_STOREFRONT_ACCESS_TOKEN"),
    apiVersion: process.env.SHOPIFY_STOREFRONT_API_VERSION ?? "2024-10",
  };
}
