import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/json-ld";
import { ProductCard } from "@/components/product-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { FAQ_ITEMS } from "@/data/faq";
import { getProductBySlug } from "@/data/products";
import { USE_CASES } from "@/data/useCases";
import { formatMoney } from "@/lib/pricing";
import { absoluteUrl } from "@/lib/seo";

function subscriptionLabel(product: ReturnType<typeof getProductBySlug>) {
  if (!product) return "";
  if (!product.subscription_required) return "Sans abonnement";
  const included = product.subscription_plans.find((p) => p.included_with_device);
  if (!included) return "Abonnement requis";
  return `${included.duration_months} mois inclus`;
}

export async function generateMetadata({
  params,
}: {
  params?: Promise<{ slug: string }> | { slug: string };
}): Promise<Metadata> {
  const { slug } = await Promise.resolve(params ?? { slug: "" });
  const product = getProductBySlug(slug);
  if (!product) return {};

  const image = product.images[0];
  const url = absoluteUrl(`/trackers/${product.slug}`);

  return {
    title: product.name,
    description: product.tagline,
    alternates: { canonical: url },
    openGraph: {
      title: product.name,
      description: product.tagline,
      url,
      images: [
        { url: absoluteUrl(image.src), width: image.width, height: image.height, alt: image.alt },
      ],
    },
  };
}

export default async function TrackerPdpPage({
  params,
}: {
  params?: Promise<{ slug: string }> | { slug: string };
}) {
  const { slug } = await Promise.resolve(params ?? { slug: "" });
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const image = product.images[0];
  const useCases = USE_CASES.filter((u) => product.use_cases.includes(u.slug)).slice(0, 6);
  const faq = FAQ_ITEMS.slice(0, 6);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Trackers", item: absoluteUrl("/trackers") },
      {
        "@type": "ListItem",
        position: 3,
        name: product.name,
        item: absoluteUrl(`/trackers/${product.slug}`),
      },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <div>
      <JsonLd data={breadcrumbJsonLd} />
      <JsonLd data={faqJsonLd} />

      <section className="relative overflow-hidden border-b">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_circle_at_22%_0%,rgba(99,102,241,0.16),transparent_55%)]"
        />
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary">Tracker</Badge>
              <Badge variant="outline">{subscriptionLabel(product)}</Badge>
            </div>

            <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">{product.name}</h1>
            <p className="text-muted-foreground max-w-2xl text-base leading-relaxed md:text-lg">
              {product.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <p className="text-2xl font-semibold">{formatMoney(product.price)}</p>
              <p className="text-muted-foreground text-sm">
                Autonomie typique {product.battery_range.typical_days[0]}–
                {product.battery_range.typical_days[1]} jours
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <Button asChild size="lg">
                <Link href={`/shop/${product.handle}`}>Acheter (mock)</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/compare">Comparer</Link>
              </Button>
              <Button asChild variant="ghost" size="lg">
                <Link href="/quiz">Quiz</Link>
              </Button>
            </div>
          </div>

          <Card className="overflow-hidden">
            <CardContent className="p-0">
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                className="h-auto w-full object-cover"
                priority
              />
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="mx-auto max-w-6xl space-y-10 px-4 py-16">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight">Ce que vous obtenez</h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Une fiche marketing claire, centrée sur l’usage. Les fonctionnalités sont mock, mais
              le contenu est 100% original.
            </p>
            <ul className="text-muted-foreground list-disc space-y-2 pl-6 text-sm">
              {product.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight">Pour quel usage</h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Quelques scénarios typiques (mock) et une page use-case dédiée.
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {useCases.map((u) => (
                <Card key={u.slug} className="hover:bg-muted/30 transition-colors">
                  <CardContent className="space-y-2 p-5">
                    <p className="text-sm font-semibold">{u.title}</p>
                    <p className="text-muted-foreground text-sm">{u.summary}</p>
                    <Button asChild variant="ghost" className="px-0">
                      <Link href={`/use-cases/${u.slug}`}>Ouvrir</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        <Separator />

        <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight">Limites & conditions</h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Les conditions expliquent ce qui dépend du réseau, de la fréquence et de
              l’environnement.
            </p>
            <ul className="text-muted-foreground list-disc space-y-2 pl-6 text-sm">
              {product.limitations.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight">FAQ</h2>
            <Accordion type="single" collapsible className="w-full">
              {faq.map((item, i) => (
                <AccordionItem key={item.question} value={`faq-${i}`}>
                  <AccordionTrigger>{item.question}</AccordionTrigger>
                  <AccordionContent>{item.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
            <Button asChild variant="outline">
              <Link href="/support">Support</Link>
            </Button>
          </div>
        </div>

        <Separator />

        <div className="space-y-4">
          <h2 className="text-2xl font-semibold tracking-tight">Acheter</h2>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Vous pouvez passer par le shop (mock) ou comparer les modèles.
          </p>
          <div className="grid gap-4 md:grid-cols-3">
            <ProductCard
              product={product}
              href={`/shop/${product.handle}`}
              ctaLabel="Aller au shop"
            />
            <ProductCard product={getProductBySlug("classic") ?? product} />
            <ProductCard product={getProductBySlug("pro") ?? product} />
          </div>
        </div>
      </section>
    </div>
  );
}
