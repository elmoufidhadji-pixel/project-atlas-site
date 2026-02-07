import Link from "next/link";

import { ProductCard } from "@/components/product-card";
import { TrackersFilterBar } from "@/components/trackers-filter-bar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { PRODUCTS } from "@/data/products";
import { USE_CASES } from "@/data/useCases";

type SearchParams = {
  q?: string;
  useCase?: string;
};

function filterProducts(params: SearchParams) {
  const q = (params.q ?? "").toLowerCase().trim();
  const useCase = (params.useCase ?? "").trim();

  return PRODUCTS.filter((p) => {
    const matchesQuery = !q
      ? true
      : `${p.name} ${p.tagline}`.toLowerCase().includes(q) ||
        p.use_cases.some((u) => u.toLowerCase().includes(q));

    const matchesUseCase = !useCase || useCase === "all" ? true : p.use_cases.includes(useCase);
    return matchesQuery && matchesUseCase;
  });
}

export default async function TrackersPage({
  searchParams,
}: {
  searchParams?: Promise<SearchParams> | SearchParams;
}) {
  const params = await Promise.resolve(searchParams ?? {});
  const results = filterProducts(params);

  const useCaseOptions = USE_CASES.map((u) => ({ value: u.slug, label: u.title }));

  return (
    <div>
      <section className="relative overflow-hidden border-b">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_circle_at_22%_0%,rgba(99,102,241,0.16),transparent_55%)]"
        />
        <div className="mx-auto max-w-6xl space-y-6 px-4 py-12">
          <div className="space-y-3">
            <Badge variant="secondary">Catalogue</Badge>
            <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">Trackers Atlas</h1>
            <p className="text-muted-foreground max-w-2xl text-base leading-relaxed md:text-lg">
              Comparez nos modèles et filtrez par usage. Les données sont mock, mais l’UX et
              l’architecture sont “prod-ready”.
            </p>
          </div>

          <TrackersFilterBar useCaseOptions={useCaseOptions} />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-muted-foreground text-sm">
              {results.length} modèle{results.length > 1 ? "s" : ""} affiché
              {results.length > 1 ? "s" : ""}
            </p>
            <Button asChild variant="ghost">
              <Link href="/compare">Ouvrir le comparateur</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl space-y-8 px-4 py-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <Separator />

        <div className="text-muted-foreground space-y-2 text-xs leading-relaxed">
          <p>
            Couverture et autonomie indiquées à titre d’exemple (prototype). Les valeurs varient
            selon l’environnement radio, la fréquence et la température.
          </p>
          <p>
            Les pages “Shop / Cart / Checkout” simulent un parcours d’achat complet avec données
            mock.
          </p>
        </div>
      </section>
    </div>
  );
}
