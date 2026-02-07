import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { AddToCart } from "@/components/add-to-cart";
import { JsonLd } from "@/components/json-ld";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getProductByHandle } from "@/data/products";
import { formatMoney } from "@/lib/pricing";
import { absoluteUrl } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params?: Promise<{ handle: string }> | { handle: string };
}): Promise<Metadata> {
  const { handle } = await Promise.resolve(params ?? { handle: "" });
  const product = getProductByHandle(handle);
  if (!product) return {};

  const image = product.images[0];
  const url = absoluteUrl(`/shop/${product.handle}`);

  return {
    title: `${product.name} — Shop`,
    description: product.tagline,
    alternates: { canonical: url },
    openGraph: {
      title: `${product.name} — Shop`,
      description: product.tagline,
      url,
      images: [
        { url: absoluteUrl(image.src), width: image.width, height: image.height, alt: image.alt },
      ],
    },
  };
}

export default async function ShopProductPage({
  params,
}: {
  params?: Promise<{ handle: string }> | { handle: string };
}) {
  const { handle } = await Promise.resolve(params ?? { handle: "" });
  const product = getProductByHandle(handle);
  if (!product) notFound();

  const image = product.images[0];
  const included = product.subscription_plans.find((p) => p.included_with_device);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Shop", item: absoluteUrl("/shop") },
      {
        "@type": "ListItem",
        position: 3,
        name: product.name,
        item: absoluteUrl(`/shop/${product.handle}`),
      },
    ],
  };

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.tagline,
    image: [absoluteUrl(image.src)],
    sku: product.id,
    brand: { "@type": "Brand", name: "Atlas" },
    offers: {
      "@type": "Offer",
      url: absoluteUrl(`/shop/${product.handle}`),
      priceCurrency: product.price.currency,
      price: String(product.price.amount),
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-12">
      <JsonLd data={breadcrumbJsonLd} />
      <JsonLd data={productJsonLd} />

      <header className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-2">
          <p className="text-muted-foreground text-sm">
            <Link href="/shop" className="hover:underline">
              Shop
            </Link>{" "}
            / {product.name}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary">Produit</Badge>
            <Badge variant="outline">
              {product.subscription_required ? "Abonnement" : "Sans abonnement"}
            </Badge>
          </div>
          <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">{product.name}</h1>
          <p className="text-muted-foreground max-w-2xl text-base leading-relaxed md:text-lg">
            {product.tagline}
          </p>
        </div>
      </header>

      <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
        <Card className="overflow-hidden">
          <CardContent className="p-0">
            <div className="bg-muted/30">
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                className="h-auto w-full object-cover"
                priority
              />
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardContent className="space-y-4 p-6">
              <div className="flex items-end justify-between gap-3">
                <div>
                  <p className="text-muted-foreground text-xs">Prix</p>
                  <p className="text-2xl font-semibold">{formatMoney(product.price)}</p>
                </div>
                <div className="text-right">
                  <p className="text-muted-foreground text-xs">Abonnement</p>
                  <p className="text-sm font-semibold">
                    {included ? `${included.duration_months} mois inclus` : "Requis"}
                  </p>
                </div>
              </div>

              <AddToCart product={product} />

              <p className="text-muted-foreground text-xs leading-relaxed">
                Checkout simulé. Les conditions d’usage, couverture et autonomie sont indicatives
                (prototype).
              </p>
            </CardContent>
          </Card>

          <Tabs defaultValue="highlights">
            <TabsList className="w-full">
              <TabsTrigger value="highlights" className="flex-1">
                Points forts
              </TabsTrigger>
              <TabsTrigger value="specs" className="flex-1">
                Specs
              </TabsTrigger>
              <TabsTrigger value="limits" className="flex-1">
                Conditions
              </TabsTrigger>
            </TabsList>

            <TabsContent value="highlights" className="space-y-3">
              <Card>
                <CardContent className="space-y-2 p-6 text-sm">
                  <ul className="list-disc space-y-1 pl-5">
                    {product.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="specs" className="space-y-3">
              <Card>
                <CardContent className="space-y-3 p-6 text-sm">
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-muted-foreground">Autonomie (typique)</p>
                    <p className="text-right font-semibold">
                      {product.battery_range.typical_days[0]}–
                      {product.battery_range.typical_days[1]} jours
                    </p>
                  </div>
                  <Separator />
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-muted-foreground">Réseau</p>
                    <p className="text-right font-semibold">{product.network_type}</p>
                  </div>
                  <Separator />
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-muted-foreground">Taille</p>
                    <p className="text-right font-semibold">
                      {product.size.mm.w}×{product.size.mm.h}×{product.size.mm.d} mm ·{" "}
                      {product.size.weight_g} g
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="limits" className="space-y-3">
              <Card>
                <CardContent className="space-y-2 p-6 text-sm">
                  <ul className="list-disc space-y-1 pl-5">
                    {product.limitations.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
