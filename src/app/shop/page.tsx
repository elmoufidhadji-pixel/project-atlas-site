import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ShopifyProductCard } from "@/components/shopify-product-card";
import { isShopifyConfigured } from "@/lib/shopify/config";
import { listShopProducts } from "@/lib/shopify/products";

export const dynamic = "force-dynamic";

export default async function ShopPage() {
  const products = await listShopProducts(24);

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-12">
      <header className="space-y-3">
        <Badge variant="secondary">Shop</Badge>
        <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">Boutique Atlas</h1>
        <p className="text-muted-foreground max-w-2xl text-base leading-relaxed md:text-lg">
          Catalogue Shopify reel, panier et checkout via Shopify Checkout.
        </p>
        <div className="flex flex-wrap gap-2">
          <Button asChild>
            <Link href="/cart">Ouvrir le panier</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/trackers">Voir la partie “Trackers”</Link>
          </Button>
        </div>
      </header>

      {!isShopifyConfigured() ? (
        <div className="rounded-xl border p-4 text-sm">
          <p className="font-semibold">Configuration requise</p>
          <p className="text-muted-foreground mt-1">
            Ajoutez <code>SHOPIFY_STORE_DOMAIN</code> et{" "}
            <code>SHOPIFY_STOREFRONT_ACCESS_TOKEN</code> dans <code>.env.local</code> pour afficher
            le catalogue reel.
          </p>
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => (
          <ShopifyProductCard key={p.id} product={p} />
        ))}
      </div>

      <Separator />

      <p className="text-muted-foreground text-xs leading-relaxed">
        Les pages “Compte” et “Support” restent des mocks pour le post-achat; le checkout est gere
        par Shopify.
      </p>
    </div>
  );
}
