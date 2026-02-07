import Image from "next/image";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import type { Product, SubscriptionPlan } from "@/lib/types";
import { formatMoney } from "@/lib/pricing";

function includedPlan(product: Product): SubscriptionPlan | null {
  return product.subscription_plans.find((p) => p.included_with_device) ?? null;
}

function subscriptionLabel(product: Product) {
  if (!product.subscription_required) return "Sans abonnement";
  const included = includedPlan(product);
  if (!included) return "Abonnement requis";
  return `${included.duration_months} mois inclus`;
}

function coverageLabel(product: Product) {
  const activation = product.countries_supported.activation_countries;
  const roaming = product.countries_supported.roaming_countries;
  const activationShort = activation.slice(0, 3).join(", ");
  const activationRest = Math.max(0, activation.length - 3);
  const roamingShort = roaming.slice(0, 2).join(", ");
  const roamingRest = Math.max(0, roaming.length - 2);

  return {
    activation: activationRest ? `${activationShort} +${activationRest}` : activationShort,
    roaming: roamingRest ? `${roamingShort} +${roamingRest}` : roamingShort,
  };
}

export function ProductCard({
  product,
  href,
  ctaLabel = "Voir le modèle",
}: {
  product: Product;
  href?: string;
  ctaLabel?: string;
}) {
  const link = href ?? `/trackers/${product.slug}`;
  const image = product.images[0];
  const coverage = coverageLabel(product);

  return (
    <Card className="group overflow-hidden">
      <CardHeader className="space-y-3">
        <div className="bg-muted/40 relative overflow-hidden rounded-lg border">
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            className="h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            priority={false}
          />
        </div>

        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <p className="text-sm font-semibold tracking-tight">{product.name}</p>
            <p className="text-muted-foreground text-sm leading-snug">{product.tagline}</p>
          </div>
          <Badge variant="secondary">{subscriptionLabel(product)}</Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        <div className="flex items-baseline justify-between gap-2">
          <p className="text-lg font-semibold">{formatMoney(product.price)}</p>
          <p className="text-muted-foreground text-xs">
            {product.battery_range.typical_days[0]}–{product.battery_range.typical_days[1]} jours
          </p>
        </div>

        <dl className="text-muted-foreground grid gap-2 text-xs">
          <div className="flex items-start justify-between gap-3">
            <dt className="text-foreground/80">Activation</dt>
            <dd className="text-right">{coverage.activation}</dd>
          </div>
          <div className="flex items-start justify-between gap-3">
            <dt className="text-foreground/80">Itinérance</dt>
            <dd className="text-right">{coverage.roaming}</dd>
          </div>
        </dl>
      </CardContent>

      <CardFooter className="flex items-center justify-between">
        <Link href={link} className="text-sm font-semibold underline-offset-4 hover:underline">
          {ctaLabel}
        </Link>
        <span className="text-muted-foreground text-xs">Mock</span>
      </CardFooter>
    </Card>
  );
}
