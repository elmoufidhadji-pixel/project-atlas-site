import Link from "next/link";

import { ProductCard } from "@/components/product-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { PRODUCTS } from "@/data/products";

export default function ShopPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-12">
      <header className="space-y-3">
        <Badge variant="secondary">Shop</Badge>
        <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">Boutique Atlas (mock)</h1>
        <p className="text-muted-foreground max-w-2xl text-base leading-relaxed md:text-lg">
          Fiches produits transactionnelles avec panier et checkout simulés.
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

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PRODUCTS.map((p) => (
          <ProductCard key={p.id} product={p} href={`/shop/${p.handle}`} ctaLabel="Voir la fiche" />
        ))}
      </div>

      <Separator />

      <p className="text-muted-foreground text-xs leading-relaxed">
        Le shop est un parcours d’achat mock (pas de paiement réel). Les pages “Compte” et “Support”
        simulent le post-achat.
      </p>
    </div>
  );
}
