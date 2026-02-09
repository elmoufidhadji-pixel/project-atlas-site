import { isShopifyConfigured } from "@/lib/shopify/config";
import { storefrontFetch } from "@/lib/shopify/storefront";
import type { ShopifyProduct } from "@/lib/shopify/types";

const PRODUCT_FRAGMENT = /* GraphQL */ `
  fragment ProductFields on Product {
    id
    handle
    title
    description
    featuredImage {
      url
      altText
      width
      height
    }
    priceRange {
      minVariantPrice {
        amount
        currencyCode
      }
    }
    variants(first: 1) {
      nodes {
        id
        title
        availableForSale
        price {
          amount
          currencyCode
        }
      }
    }
  }
`;

export async function listShopProducts(first = 24): Promise<ShopifyProduct[]> {
  if (!isShopifyConfigured()) return [];

  const data = await storefrontFetch<{ products: { nodes: ShopifyProduct[] } }>({
    query: /* GraphQL */ `
      ${PRODUCT_FRAGMENT}
      query Products($first: Int!) {
        products(first: $first, sortKey: TITLE) {
          nodes {
            ...ProductFields
          }
        }
      }
    `,
    variables: { first },
    revalidate: 60,
  });

  return data.products.nodes;
}

export async function getShopProductByHandle(handle: string): Promise<ShopifyProduct | null> {
  if (!isShopifyConfigured()) return null;
  if (!handle) return null;

  const data = await storefrontFetch<{ productByHandle: ShopifyProduct | null }>({
    query: /* GraphQL */ `
      ${PRODUCT_FRAGMENT}
      query ProductByHandle($handle: String!) {
        productByHandle(handle: $handle) {
          ...ProductFields
        }
      }
    `,
    variables: { handle },
    revalidate: 60,
  });

  return data.productByHandle;
}

