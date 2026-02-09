import Link from "next/link";
import { redirect } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getCart } from "@/lib/shopify/cart";
import { isShopifyConfigured } from "@/lib/shopify/config";

export const dynamic = "force-dynamic";

export default async function CheckoutPage() {
  if (!isShopifyConfigured()) {
    return (
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-12">
        <Badge variant="secondary">Checkout</Badge>
        <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">Checkout Shopify</h1>
        <p className="text-muted-foreground text-base leading-relaxed">
          Configuration requise: ajoutez <code>SHOPIFY_STORE_DOMAIN</code> et{" "}
          <code>SHOPIFY_STOREFRONT_ACCESS_TOKEN</code> dans <code>.env.local</code>.
        </p>
        <Button asChild>
          <Link href="/shop">Aller au shop</Link>
        </Button>
      </div>
    );
  }

  const cart = await getCart();
  if (cart?.checkoutUrl) redirect(cart.checkoutUrl);

  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-12">
      <Badge variant="secondary">Checkout</Badge>
      <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">Rien a payer</h1>
      <p className="text-muted-foreground text-base leading-relaxed">
        Votre panier est vide. Ajoutez un produit puis revenez ici.
      </p>
      <Button asChild>
        <Link href="/shop">Aller au shop</Link>
      </Button>
    </div>
  );
}
