"use client";

import React from "react";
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
import { IconChevronDown } from "@/components/ui/icons";
import { FAQ_ITEMS } from "@/data/faq";
import { PRODUCTS } from "@/data/products";
import { USE_CASES } from "@/data/useCases";
import { cn } from "@/lib/utils";

const HERO_SLIDES = [
  {
    title: "Traceurs GPS + santé en une interface claire.",
    body: "Surveille tes actifs, ton vélo ou ton compagnon à quatre pattes sans bruit inutile.",
  },
  {
    title: "Autonomie optimisée, alertes utiles.",
    body: "Modes parking, zones horaires, et diagnostic guidé pour éviter les faux positifs.",
  },
  {
    title: "Prêt pour les pros comme pour la famille.",
    body: "Tableau de bord, partage d’accès et recommandation rapide via un quiz.",
  },
];

const TRUST_MARKERS = [
  { label: "Expérience premium", value: "UX soignée + dark mode" },
  { label: "Stack moderne", value: "Next.js, TS, shadcn" },
];

const VALUE_PROPS = [
  { title: "Clarté", text: "Hiérarchie typographique lisible et actions visibles." },
  { title: "Performance", text: "Images optimisées, préchargement et lazy-load." },
  { title: "Contrôle", text: "Comparateur, quiz express et support guidé." },
  { title: "Accessibilité", text: "Focus visible, aria sur carrousels/accordéons." },
];

const TESTIMONIALS = [
  { product: "Atlas Pro", quote: "Le comparateur m’a évité des erreurs d’achat.", author: "Léa R." },
  { product: "Atlas Mini", quote: "Mode parking + alertes sobres pour mon vélo.", author: "Nicolas T." },
  { product: "Biotracker", quote: "Les zones sûres rassurent toute la famille.", author: "Camille S." },
  { product: "Atlas Classic", quote: "Installation en 5 minutes, interface limpide.", author: "Ana P." },
  { product: "Atlas Bike", quote: "Autonomie cohérente même en ville dense.", author: "Marc D." },
];

function formatPrice(amount: number, currency: string) {
  return new Intl.NumberFormat("fr-FR", { style: "currency", currency }).format(amount);
}

function SectionTitle({
  eyebrow,
  title,
  desc,
  actions,
}: {
  eyebrow?: string;
  title: string;
  desc?: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="space-y-2">
        {eyebrow ? <Badge variant="secondary">{eyebrow}</Badge> : null}
        <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">{title}</h2>
        {desc ? <p className="text-muted-foreground max-w-2xl text-sm leading-relaxed">{desc}</p> : null}
      </div>
      {actions}
    </div>
  );
}

function HeroCarousel() {
  const [index, setIndex] = React.useState(0);
  const slide = HERO_SLIDES[index];
  const prev = () => setIndex((prevIndex) => (prevIndex - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const next = () => setIndex((prevIndex) => (prevIndex + 1) % HERO_SLIDES.length);

  return (
    <div className="rounded-3xl border border-border/70 bg-linear-to-br from-subtle via-white to-white p-6 shadow-lg">
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-[0.12em] text-muted-foreground">Carousel</p>
        <h3 className="text-xl font-semibold">{slide.title}</h3>
        <p className="text-muted-foreground text-sm leading-relaxed">{slide.body}</p>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div className="flex gap-2">
          <Button variant="outline" size="icon" aria-label="Précédent" onClick={prev}>
            <IconChevronDown className="-rotate-90 size-4" />
          </Button>
          <Button variant="outline" size="icon" aria-label="Suivant" onClick={next}>
            <IconChevronDown className="rotate-90 size-4" />
          </Button>
        </div>
        <div className="flex gap-2" aria-label="Pagination">
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className="h-2.5 w-2.5 rounded-full transition"
              aria-label={`Aller à la diapositive ${i + 1}`}
              style={{
                backgroundColor: i === index ? "var(--foreground)" : "var(--border)",
                opacity: i === index ? 1 : 0.55,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function ValuePropGrid() {
  return (
    <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {VALUE_PROPS.map((v) => (
        <Card key={v.title} className="border-border/80 bg-subtle shadow-sm">
          <CardContent className="space-y-2 p-5">
            <div className="h-9 w-9 rounded-lg bg-foreground/90 text-primary-foreground grid place-items-center text-sm font-semibold">
              ·
            </div>
            <p className="font-semibold">{v.title}</p>
            <p className="text-muted-foreground text-sm leading-relaxed">{v.text}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function ProductCarousel() {
  return (
    <div className="mt-6">
      <div className="no-scrollbar flex gap-4 overflow-x-auto pb-2">
        {PRODUCTS.map((p) => (
          <div
            key={p.id}
            className="min-w-[240px] max-w-[260px] rounded-2xl border border-border/70 bg-card shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <div className="h-36 rounded-2xl rounded-b-none bg-muted/80" />
            <div className="space-y-2 p-4">
              <p className="text-xs uppercase tracking-wide text-muted-foreground">{p.network_type}</p>
              <p className="text-base font-semibold">{p.name}</p>
              <p className="text-muted-foreground text-sm">{p.tagline}</p>
              <p className="text-sm font-semibold">{formatPrice(p.price.amount, p.price.currency)}</p>
              <div className="flex gap-2">
                <Button asChild size="sm">
                  <Link href={`/trackers/${p.slug}`}>Découvrir</Link>
                </Button>
                <Button asChild size="sm" variant="outline">
                  <Link href={`/shop/${p.handle}`}>Boutique</Link>
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProductChooser() {
  const featured = PRODUCTS.slice(0, 3);
  return (
    <div className="mt-8 grid gap-4 md:grid-cols-3">
      {featured.map((p) => (
        <Card key={p.id} className="border-border/80 bg-card shadow-sm">
          <CardHeader>
            <CardTitle className="text-base">{p.name}</CardTitle>
            <p className="text-muted-foreground text-sm leading-relaxed">{p.tagline}</p>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <div className="flex items-baseline gap-2 text-foreground">
              <span className="text-xl font-semibold">{formatPrice(p.price.amount, p.price.currency)}</span>
              <span className="text-xs uppercase tracking-wide">+ abonnement</span>
            </div>
            <p>Autonomie: {p.battery_range.typical_days[0]}–{p.battery_range.typical_days[1]} jours</p>
            <p>Couverture: {p.countries_supported.activation_countries.slice(0, 3).join(", ")}…</p>
            <div className="flex flex-wrap gap-2">
              {p.subscription_plans.slice(0, 2).map((plan) => (
                <Badge key={plan.plan} variant="outline">
                  {plan.label}
                </Badge>
              ))}
            </div>
            <div className="flex gap-2">
              <Button asChild size="sm">
                <Link href={`/shop/${p.handle}`}>Ajouter</Link>
              </Button>
              <Button asChild size="sm" variant="ghost">
                <Link href={`/trackers/${p.slug}`}>Voir le détail</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function AutonomyStrip() {
  const items = PRODUCTS.map((p) => ({
    title: p.name,
    value: `${p.battery_range.typical_days[0]}–${p.battery_range.typical_days[1]} jours`,
  }));
  return (
    <div className="mt-6 rounded-2xl border border-border/70 bg-subtle p-4 shadow-sm">
      <div className="no-scrollbar flex gap-3 overflow-x-auto pb-1">
        {items.map((item) => (
          <div key={item.title} className="min-w-[200px] rounded-xl border border-border bg-card px-4 py-3 shadow-xs">
            <p className="text-sm font-semibold">{item.title}</p>
            <p className="text-muted-foreground text-sm">{item.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function UseCaseTabs() {
  const [active, setActive] = React.useState(USE_CASES[0]?.slug ?? "");
  const current = USE_CASES.find((u) => u.slug === active) ?? USE_CASES[0];
  const recommended = current?.recommended_products
    .map((slug) => PRODUCTS.find((p) => p.slug === slug))
    .filter(Boolean)
    .slice(0, 2);

  return (
    <div className="mt-6 space-y-6">
      <div className="flex flex-wrap gap-2">
        {USE_CASES.slice(0, 6).map((useCase) => {
          const isActive = useCase.slug === active;
          return (
            <button
              key={useCase.slug}
              onClick={() => setActive(useCase.slug)}
              aria-pressed={isActive}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition",
                isActive ? "bg-foreground text-primary-foreground" : "border-border hover:bg-muted",
              )}
            >
              {useCase.title}
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-start">
        <Card className="border-border/80 bg-card shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg">{current?.title}</CardTitle>
            <p className="text-muted-foreground text-sm leading-relaxed">{current?.summary}</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Produits suggérés</p>
              <div className="flex flex-wrap gap-3">
                {recommended?.map((p) => (
                  <Link
                    key={p!.id}
                    href={`/trackers/${p!.slug}`}
                    className="rounded-xl border border-border px-3 py-2 text-sm font-semibold hover:bg-muted"
                  >
                    {p!.name}
                  </Link>
                ))}
              </div>
            </div>
            <div className="flex gap-2">
              <Button asChild size="sm">
                <Link href={`/use-cases/${current?.slug}`}>Ouvrir le cas</Link>
              </Button>
              <Button asChild size="sm" variant="outline">
                <Link href="/compare">Comparer</Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="rounded-2xl border border-border/70 bg-linear-to-br from-subtle to-white p-6 shadow-sm">
          <div className="h-56 rounded-xl border border-dashed border-border/70 bg-muted/60" />
          <p className="text-muted-foreground mt-4 text-sm">Visuel placeholder du scénario.</p>
        </div>
      </div>
    </div>
  );
}

function Testimonials() {
  return (
    <div className="mt-6 no-scrollbar flex gap-4 overflow-x-auto pb-2">
      {TESTIMONIALS.map((t, i) => (
        <Card key={i} className="min-w-[280px] max-w-[320px] border-border/80 bg-card shadow-sm">
          <CardContent className="space-y-3 p-5">
            <p className="text-xs uppercase tracking-wide text-muted-foreground">{t.product}</p>
            <p className="text-base leading-relaxed">“{t.quote}”</p>
            <p className="text-sm font-semibold">{t.author}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function FAQBlock() {
  const items = FAQ_ITEMS.slice(0, 6);
  return (
    <Card className="border-border/80 bg-card shadow-sm">
      <CardHeader className="space-y-1">
        <CardTitle className="text-lg">Questions fréquentes</CardTitle>
        <p className="text-muted-foreground text-sm">Accès rapide aux points bloquants.</p>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible className="w-full">
          {items.map((item, index) => (
            <AccordionItem key={item.question} value={`faq-${index}`} className="border-border">
              <AccordionTrigger className="text-left">{item.question}</AccordionTrigger>
              <AccordionContent>{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <div className="mt-4 flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/support">Accéder au support</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/support/diagnostic">Diagnostic guidé</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export default function HomePage() {
  const featured = PRODUCTS.slice(0, 3);

  return (
    <div className="space-y-16 pb-16">
      <section className="mx-auto max-w-6xl px-4 pt-12">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="space-y-6">
            <Badge variant="secondary">Structure refondue</Badge>
            <div className="space-y-3">
              <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
                Une expérience e-commerce inspirée Invoxia, 100% originale.
              </h1>
              <p className="text-muted-foreground text-base leading-relaxed md:text-lg">
                Hero + carrousels + tabs + FAQ, avec des CTA clairs, des données mock et toutes les pages Atlas existantes
                (quiz, compare, compte, support).
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="/trackers">Explorer les trackers</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/quiz">Quiz express</Link>
              </Button>
              <Button asChild size="lg" variant="ghost">
                <Link href="/compare">Comparer</Link>
              </Button>
            </div>
            <div className="flex flex-wrap gap-3">
              {TRUST_MARKERS.map((m) => (
                <div key={m.label} className="rounded-xl border border-border/70 bg-subtle px-4 py-3">
                  <p className="text-xs uppercase tracking-wide text-muted-foreground">{m.label}</p>
                  <p className="text-sm font-semibold">{m.value}</p>
                </div>
              ))}
            </div>
          </div>

          <HeroCarousel />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4">
        <SectionTitle
          eyebrow="Sélection"
          title="Carrousel produits"
          desc="Cartes avec CTA, prix, tagline, et action boutique."
          actions={
            <div className="flex gap-2">
              <Button asChild variant="outline" size="sm">
                <Link href="/shop">Boutique</Link>
              </Button>
              <Button asChild variant="ghost" size="sm">
                <Link href="/trackers">Tous les modèles</Link>
              </Button>
            </div>
          }
        />
        <ProductCarousel />
      </section>

      <section className="mx-auto max-w-6xl px-4">
        <SectionTitle
          eyebrow="Preuves"
          title="Pourquoi ce layout"
          desc="Bloc valeur + cartes comparatives pour rappeler les promesses clés."
        />
        <ValuePropGrid />
      </section>

      <section className="mx-auto max-w-6xl px-4">
        <SectionTitle
          eyebrow="Choisir"
          title="Comparatif léger"
          desc="3 cartes inspirées d’un configurateur: prix, autonomie, plans."
          actions={
            <Button asChild variant="ghost" size="sm">
              <Link href="/compare">Comparer tout</Link>
            </Button>
          }
        />
        <ProductChooser />
      </section>

      <section className="mx-auto max-w-6xl px-4">
        <SectionTitle
          eyebrow="Autonomie"
          title="Durée de vie estimée"
          desc="Mini-cartes en carrousel horizontal: autonomie en jours."
        />
        <AutonomyStrip />
      </section>

      <section className="mx-auto max-w-6xl px-4">
        <SectionTitle
          eyebrow="Use cases"
          title="Tabs segmentés"
          desc="Switch entre 6 scénarios, CTA vers la page MDX et comparateur."
        />
        <UseCaseTabs />
      </section>

      <section className="mx-auto max-w-6xl px-4">
        <SectionTitle
          eyebrow="Avis"
          title="Témoignages"
          desc="Carrousel horizontal simple avec produit + citation."
          actions={
            <Button asChild variant="ghost" size="sm">
              <Link href="/support">Voir le support</Link>
            </Button>
          }
        />
        <Testimonials />
      </section>

      <section className="mx-auto max-w-6xl px-4">
        <SectionTitle
          eyebrow="FAQ"
          title="Accordéon + CTA support"
          desc="Structure OS2-like: accordéon en <details> équivalent (shadcn)."
        />
        <FAQBlock />
      </section>

      <section className="mx-auto max-w-6xl px-4">
        <SectionTitle
          eyebrow="Découvrir"
          title="Grille produits classique"
          desc="On garde aussi la grille full ProductCard pour cohérence Atlas."
          actions={
            <Button asChild variant="outline" size="sm">
              <Link href="/trackers">Voir tout</Link>
            </Button>
          }
        />
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
