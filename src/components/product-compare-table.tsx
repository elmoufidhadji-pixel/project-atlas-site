import type { ReactNode } from "react";

import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { USE_CASES } from "@/data/useCases";
import { formatMoney } from "@/lib/pricing";
import type { Product } from "@/lib/types";

function subscriptionLabel(product: Product) {
  if (!product.subscription_required) return "Sans abonnement";
  const included = product.subscription_plans.find((p) => p.included_with_device);
  if (!included) return "Requis";
  return `${included.duration_months} mois inclus`;
}

function getUseCaseTitles(slugs: string[]) {
  const map = new Map(USE_CASES.map((u) => [u.slug, u.title]));
  return slugs
    .map((s) => map.get(s) ?? s)
    .slice(0, 3)
    .filter(Boolean);
}

export function ProductCompareTable({ products }: { products: Product[] }) {
  const rows: Array<{
    label: string;
    render: (p: Product) => ReactNode;
  }> = [
    { label: "Prix", render: (p) => formatMoney(p.price) },
    {
      label: "Abonnement",
      render: (p) => <Badge variant="secondary">{subscriptionLabel(p)}</Badge>,
    },
    {
      label: "Autonomie (typique)",
      render: (p) => `${p.battery_range.typical_days[0]}–${p.battery_range.typical_days[1]} jours`,
    },
    { label: "Réseau", render: (p) => p.network_type },
    {
      label: "Activation",
      render: (p) => p.countries_supported.activation_countries.join(", "),
    },
    {
      label: "Itinérance",
      render: (p) => p.countries_supported.roaming_countries.join(", "),
    },
    {
      label: "Taille",
      render: (p) => `${p.size.mm.w}×${p.size.mm.h}×${p.size.mm.d} mm`,
    },
    {
      label: "Recommandé pour",
      render: (p) => (
        <div className="flex flex-wrap gap-1.5">
          {getUseCaseTitles(p.use_cases).map((t) => (
            <Badge key={t} variant="outline" className="font-medium">
              {t}
            </Badge>
          ))}
        </div>
      ),
    },
  ];

  return (
    <div className="rounded-xl border">
      <Table>
        <TableHeader className="bg-background/90 sticky top-0 z-10 backdrop-blur">
          <TableRow>
            <TableHead className="bg-background/90 sticky left-0 z-20 w-[180px] backdrop-blur">
              Critère
            </TableHead>
            {products.map((p) => (
              <TableHead key={p.id} className="min-w-[220px]">
                {p.name}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>

        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.label}>
              <TableCell className="bg-background/90 sticky left-0 z-10 font-semibold backdrop-blur">
                {row.label}
              </TableCell>
              {products.map((p) => (
                <TableCell key={`${row.label}-${p.id}`}>{row.render(p)}</TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
