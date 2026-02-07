import Link from "next/link";

import { ProductCard } from "@/components/product-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { FAQ_ITEMS } from "@/data/faq";
import { PRODUCTS } from "@/data/products";
import { USE_CASES } from "@/data/useCases";

export default function HomePage() {
  const featured = PRODUCTS.slice(0, 3);
  const faq = FAQ_ITEMS.slice(0, 5);
  const useCases = USE_CASES.slice(0, 6);

  return (
    <div>
      <section className="relative overflow-hidden border-b">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_circle_at_18%_15%,rgba(99,102,241,0.16),transparent_55%),radial-gradient(900px_circle_at_85%_10%,rgba(34,211,238,0.10),transparent_55%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-10 -left-24 size-80 rounded-full bg-emerald-400/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-16 -right-24 size-96 rounded-full bg-indigo-500/10 blur-3xl"
        />

        <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
          <div className="max-w-2xl space-y-5">
            <Badge variant="secondary">Prototype</Badge>
            <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">
              Traceurs GPS & biotracker animal, sans compromis sur l’UX.
            </h1>
            <p className="text-muted-foreground text-base leading-relaxed md:text-lg">
              Atlas est un prototype “prod-ready” 100% original: pages clés, données mock réalistes,
              SEO, a11y, et un design minimal premium.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="/trackers">Découvrir les trackers</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/quiz">Quiz (3 min)</Link>
              </Button>
              <Button asChild variant="ghost" size="lg">
                <Link href="/compare">Comparer</Link>
              </Button>
            </div>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Design system</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground text-sm leading-relaxed">
                Composants réutilisables, focus visible, et un mode sombre piloté par le système (et
                par l’utilisateur).
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Données mock</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground text-sm leading-relaxed">
                Produits, FAQ, use cases, commandes, appareils et tickets support: tout est cohérent
                et typé.
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Perf + SEO</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground text-sm leading-relaxed">
                Next.js App Router, images optimisées, metadata, et structures prêtes à recevoir du
                JSON-LD.
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold tracking-tight">Nos modèles</h2>
            <p className="text-muted-foreground max-w-2xl text-sm leading-relaxed">
              Des trackers conçus pour des usages concrets: parking urbain, vélo, flotte pro et
              biotracking animal.
            </p>
          </div>
          <Button asChild variant="ghost">
            <Link href="/trackers">Voir tout</Link>
          </Button>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <Separator />

      <section className="bg-muted/20 border-b">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold tracking-tight">Cas d’usage</h2>
            <p className="text-muted-foreground max-w-2xl text-sm leading-relaxed">
              Des pages “use cases” en MDX (à venir) pour illustrer des scénarios et recommander le
              bon modèle.
            </p>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {useCases.map((u) => (
              <Card key={u.slug} className="hover:bg-muted/40 transition-colors">
                <CardHeader className="space-y-1">
                  <CardTitle className="text-base">{u.title}</CardTitle>
                  <p className="text-muted-foreground text-sm">{u.summary}</p>
                </CardHeader>
                <CardContent>
                  <Button asChild variant="ghost" className="px-0">
                    <Link href={`/use-cases/${u.slug}`}>Ouvrir le use case</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-start">
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight">FAQ rapide</h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Quelques réponses courtes pour cadrer le prototype. La FAQ complète sera utilisée sur
              les pages produits.
            </p>
            <Accordion type="single" collapsible className="w-full">
              {faq.map((item, index) => (
                <AccordionItem key={item.question} value={`faq-${index}`}>
                  <AccordionTrigger>{item.question}</AccordionTrigger>
                  <AccordionContent>{item.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Vous voulez aller plus vite ?</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground space-y-3 text-sm leading-relaxed">
                <p>
                  Le quiz recommande un modèle en 3 à 5 questions, avec justification et
                  alternative.
                </p>
                <Button asChild>
                  <Link href="/quiz">Démarrer le quiz</Link>
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Support & diagnostic</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground space-y-3 text-sm leading-relaxed">
                <p>
                  Une recherche d’articles + un diagnostic guidé (arbre décisionnel) pour résoudre
                  les cas courants avant ticket.
                </p>
                <Button asChild variant="outline">
                  <Link href="/support">Ouvrir le support</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
