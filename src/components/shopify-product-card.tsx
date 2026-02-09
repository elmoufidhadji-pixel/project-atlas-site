import Image from "next/image";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import type { ShopifyProduct } from "@/lib/shopify/types";
import { shopifyMoneyToMoney } from "@/lib/shopify/convert";
import { formatMoney } from "@/lib/pricing";

export function ShopifyProductCard({ product }: { product: ShopifyProduct }) {
  const image = product.featuredImage;
  const price = shopifyMoneyToMoney(product.priceRange.minVariantPrice);

  return (
    <Card className="group overflow-hidden">
      <CardHeader className="space-y-3">
        <div className="bg-muted/40 relative overflow-hidden rounded-lg border">
          {image ? (
            <Image
              src={image.url}
              alt={image.altText ?? product.title}
              width={image.width ?? 1200}
              height={image.height ?? 900}
              className="h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
          ) : (
            <div className="bg-muted/60 flex aspect-[4/3] w-full items-center justify-center">
              <span className="text-muted-foreground text-xs">Image</span>
            </div>
          )}
        </div>

        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <p className="text-sm font-semibold tracking-tight">{product.title}</p>
            <p className="text-muted-foreground line-clamp-2 text-sm leading-snug">
              {product.description || "Produit Shopify"}
            </p>
          </div>
          <Badge variant="secondary">Shopify</Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        <div className="flex items-baseline justify-between gap-2">
          <p className="text-lg font-semibold">{formatMoney(price)}</p>
          <p className="text-muted-foreground text-xs">A partir de</p>
        </div>
      </CardContent>

      <CardFooter className="flex items-center justify-between">
        <Link
          href={`/shop/${product.handle}`}
          className="text-sm font-semibold underline-offset-4 hover:underline"
        >
          Voir la fiche
        </Link>
        <span className="text-muted-foreground text-xs">Live</span>
      </CardFooter>
    </Card>
  );
}

