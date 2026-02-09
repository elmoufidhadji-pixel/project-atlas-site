import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { AddToCartShopify } from "@/components/add-to-cart-shopify";
import { JsonLd } from "@/components/json-ld";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatMoney } from "@/lib/pricing";
import { shopifyMoneyToMoney } from "@/lib/shopify/convert";
import { isShopifyConfigured } from "@/lib/shopify/config";
import { getShopProductByHandle } from "@/lib/shopify/products";
import { absoluteUrl } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params?: Promise<{ handle: string }> | { handle: string };
}): Promise<Metadata> {
  const { handle } = await Promise.resolve(params ?? { handle: "" });
  const product = await getShopProductByHandle(handle);
  if (!product) return {};

  const image = product.featuredImage;
  const url = absoluteUrl(`/shop/${product.handle}`);

  return {
    title: `${product.title} — Shop`,
    description: product.description,
    alternates: { canonical: url },
    openGraph: {
      title: `${product.title} — Shop`,
      description: product.description,
      url,
      images: image
        ? [
            {
              url: image.url,
              width: image.width ?? 1200,
              height: image.height ?? 900,
              alt: image.altText ?? product.title,
            },
          ]
        : [],
    },
  };
}

export default async function ShopProductPage({
  params,
}: {
  params?: Promise<{ handle: string }> | { handle: string };
}) {
  if (!isShopifyConfigured()) {
    return (
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-12">
        <Badge variant="secondary">Shop</Badge>
        <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">Produit Shopify</h1>
        <p className="text-muted-foreground text-base leading-relaxed">
          Configuration requise: ajoutez <code>SHOPIFY_STORE_DOMAIN</code> et{" "}
          <code>SHOPIFY_STOREFRONT_ACCESS_TOKEN</code> dans <code>.env.local</code>.
        </p>
        <Button asChild>
          <Link href="/shop">Retour shop</Link>
        </Button>
      </div>
    );
  }

  const { handle } = await Promise.resolve(params ?? { handle: "" });
  const product = await getShopProductByHandle(handle);
  if (!product) notFound();

  const image = product.featuredImage;
  const variant = product.variants.nodes[0] ?? null;
  if (!variant) notFound();
  const price = shopifyMoneyToMoney(variant.price);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Shop", item: absoluteUrl("/shop") },
      {
        "@type": "ListItem",
        position: 3,
        name: product.title,
        item: absoluteUrl(`/shop/${product.handle}`),
      },
    ],
  };

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description,
    image: image ? [image.url] : [],
    sku: product.id,
    brand: { "@type": "Brand", name: "Atlas" },
    offers: {
      "@type": "Offer",
      url: absoluteUrl(`/shop/${product.handle}`),
      priceCurrency: price.currency,
      price: String(price.amount),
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
            / {product.title}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary">Produit</Badge>
            <Badge variant="outline">Checkout Shopify</Badge>
          </div>
          <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">{product.title}</h1>
          <p className="text-muted-foreground max-w-2xl text-base leading-relaxed md:text-lg">
            {product.description}
          </p>
        </div>
      </header>

      <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
        <Card className="overflow-hidden">
          <CardContent className="p-0">
            <div className="bg-muted/30">
              {image ? (
                <Image
                  src={image.url}
                  alt={image.altText ?? product.title}
                  width={image.width ?? 1200}
                  height={image.height ?? 900}
                  className="h-auto w-full object-cover"
                  priority
                />
              ) : (
                <div className="flex aspect-[4/3] items-center justify-center">
                  <span className="text-muted-foreground text-xs">Image</span>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardContent className="space-y-4 p-6">
              <div className="flex items-end justify-between gap-3">
                <div>
                  <p className="text-muted-foreground text-xs">Prix</p>
                  <p className="text-2xl font-semibold">{formatMoney(price)}</p>
                </div>
                <div className="text-right">
                  <p className="text-muted-foreground text-xs">Variant</p>
                  <p className="text-sm font-semibold">{variant.title}</p>
                </div>
              </div>

              <AddToCartShopify
                variantId={variant.id}
                priceLabel={formatMoney(price)}
                defaultQty={1}
              />

              <p className="text-muted-foreground text-xs leading-relaxed">
                Le paiement s&apos;effectue sur Shopify Checkout. Les autres pages Atlas (compte/support)
                restent des mocks.
              </p>
            </CardContent>
          </Card>

          <Tabs defaultValue="description">
            <TabsList className="w-full">
              <TabsTrigger value="description" className="flex-1">
                Description
              </TabsTrigger>
              <TabsTrigger value="delivery" className="flex-1">
                Livraison
              </TabsTrigger>
              <TabsTrigger value="returns" className="flex-1">
                Retours
              </TabsTrigger>
            </TabsList>

            <TabsContent value="description" className="space-y-3">
              <Card>
                <CardContent className="space-y-2 p-6 text-sm">
                  <p className="text-muted-foreground leading-relaxed">{product.description}</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="delivery" className="space-y-3">
              <Card>
                <CardContent className="space-y-3 p-6 text-sm">
                  <p className="text-muted-foreground leading-relaxed">
                    Livraison calculee sur Shopify Checkout selon l&apos;adresse et les options
                    disponibles.
                  </p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="returns" className="space-y-3">
              <Card>
                <CardContent className="space-y-2 p-6 text-sm">
                  <p className="text-muted-foreground leading-relaxed">
                    Les conditions de retours et remboursements sont definies dans Shopify. (Cette
                    section peut etre enrichie avec du contenu CMS.)
                  </p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
