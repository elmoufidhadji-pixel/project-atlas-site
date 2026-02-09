import { cookies } from "next/headers";

import { isShopifyConfigured } from "@/lib/shopify/config";
import { storefrontFetch } from "@/lib/shopify/storefront";
import type { ShopifyCart } from "@/lib/shopify/types";

const CART_COOKIE = "atlas_shopify_cart_id";

const CART_FRAGMENT = /* GraphQL */ `
  fragment CartFields on Cart {
    id
    checkoutUrl
    totalQuantity
    cost {
      subtotalAmount {
        amount
        currencyCode
      }
      totalAmount {
        amount
        currencyCode
      }
    }
    lines(first: 50) {
      nodes {
        id
        quantity
        merchandise {
          ... on ProductVariant {
            id
            title
            price {
              amount
              currencyCode
            }
            product {
              handle
              title
              featuredImage {
                url
                altText
                width
                height
              }
            }
          }
        }
      }
    }
  }
`;

export async function getCartId(): Promise<string | null> {
  const jar = await cookies();
  return jar.get(CART_COOKIE)?.value ?? null;
}

export async function setCartId(cartId: string) {
  const jar = await cookies();
  jar.set(CART_COOKIE, cartId, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 14,
  });
}

export async function clearCartId() {
  const jar = await cookies();
  jar.delete(CART_COOKIE);
}

export async function getCart(cartId?: string | null): Promise<ShopifyCart | null> {
  if (!isShopifyConfigured()) return null;
  const id = cartId ?? (await getCartId());
  if (!id) return null;

  const data = await storefrontFetch<{ cart: ShopifyCart | null }>({
    query: /* GraphQL */ `
      ${CART_FRAGMENT}
      query Cart($id: ID!) {
        cart(id: $id) {
          ...CartFields
        }
      }
    `,
    variables: { id },
    cache: "no-store",
  });

  return data.cart ?? null;
}

export async function getOrCreateCart(): Promise<ShopifyCart | null> {
  if (!isShopifyConfigured()) return null;

  const existing = await getCart();
  if (existing) return existing;

  const data = await storefrontFetch<{ cartCreate: { cart: ShopifyCart } }>({
    query: /* GraphQL */ `
      ${CART_FRAGMENT}
      mutation CartCreate {
        cartCreate {
          cart {
            ...CartFields
          }
        }
      }
    `,
    cache: "no-store",
  });

  await setCartId(data.cartCreate.cart.id);
  return data.cartCreate.cart;
}

export async function cartLinesAdd({
  merchandiseId,
  quantity,
}: {
  merchandiseId: string;
  quantity: number;
}): Promise<ShopifyCart | null> {
  const cart = await getOrCreateCart();
  if (!cart) return null;

  const data = await storefrontFetch<{
    cartLinesAdd: { cart: ShopifyCart; userErrors: Array<{ field: string[] | null; message: string }> };
  }>({
    query: /* GraphQL */ `
      ${CART_FRAGMENT}
      mutation CartLinesAdd($cartId: ID!, $lines: [CartLineInput!]!) {
        cartLinesAdd(cartId: $cartId, lines: $lines) {
          cart {
            ...CartFields
          }
          userErrors {
            field
            message
          }
        }
      }
    `,
    variables: { cartId: cart.id, lines: [{ merchandiseId, quantity }] },
    cache: "no-store",
  });

  return data.cartLinesAdd.cart;
}

export async function cartLinesUpdate({
  lineId,
  quantity,
}: {
  lineId: string;
  quantity: number;
}): Promise<ShopifyCart | null> {
  const cartId = await getCartId();
  if (!cartId) return null;

  const data = await storefrontFetch<{
    cartLinesUpdate: { cart: ShopifyCart; userErrors: Array<{ field: string[] | null; message: string }> };
  }>({
    query: /* GraphQL */ `
      ${CART_FRAGMENT}
      mutation CartLinesUpdate($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
        cartLinesUpdate(cartId: $cartId, lines: $lines) {
          cart {
            ...CartFields
          }
          userErrors {
            field
            message
          }
        }
      }
    `,
    variables: { cartId, lines: [{ id: lineId, quantity }] },
    cache: "no-store",
  });

  return data.cartLinesUpdate.cart;
}

export async function cartLinesRemove({ lineId }: { lineId: string }): Promise<ShopifyCart | null> {
  const cartId = await getCartId();
  if (!cartId) return null;

  const data = await storefrontFetch<{
    cartLinesRemove: { cart: ShopifyCart; userErrors: Array<{ field: string[] | null; message: string }> };
  }>({
    query: /* GraphQL */ `
      ${CART_FRAGMENT}
      mutation CartLinesRemove($cartId: ID!, $lineIds: [ID!]!) {
        cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
          cart {
            ...CartFields
          }
          userErrors {
            field
            message
          }
        }
      }
    `,
    variables: { cartId, lineIds: [lineId] },
    cache: "no-store",
  });

  return data.cartLinesRemove.cart;
}

