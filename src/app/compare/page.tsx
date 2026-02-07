import Link from "next/link";

import { ProductCompareTable } from "@/components/product-compare-table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { PRODUCTS } from "@/data/products";

export default function ComparePage() {
  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-12">
      <header className="space-y-3">
        <Badge variant="secondary">Comparateur</Badge>
        <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">Comparer les trackers</h1>
        <p className="text-muted-foreground max-w-2xl text-base leading-relaxed md:text-lg">
          Tableau complet avec en-tête sticky. Faites défiler verticalement, et scrollez
          horizontalement sur mobile.
        </p>
        <div className="flex flex-wrap gap-2">
          <Button asChild>
            <Link href="/quiz">Faire le quiz</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/trackers">Retour au listing</Link>
          </Button>
        </div>
      </header>

      <ProductCompareTable products={PRODUCTS} />

      <Separator />

      <div className="text-muted-foreground space-y-2 text-xs leading-relaxed">
        <p>
          “Recommandé pour” est généré depuis les use cases mock. Dans une version réelle, ce
          tableau pourrait être personnalisable (sélection de colonnes, pinning, export).
        </p>
      </div>
    </div>
  );
}
