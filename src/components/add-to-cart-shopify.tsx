"use client";

import * as React from "react";
import Link from "next/link";
import { useFormStatus } from "react-dom";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { shopifyAddToCartAction } from "@/lib/shopify/actions";

function SubmitButton({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? "Ajout..." : label}
    </Button>
  );
}

export function AddToCartShopify({
  variantId,
  priceLabel,
  defaultQty = 1,
}: {
  variantId: string;
  priceLabel: string;
  defaultQty?: number;
}) {
  const [qty, setQty] = React.useState(defaultQty);

  return (
    <form action={shopifyAddToCartAction} className="flex flex-wrap items-end gap-2">
      <input type="hidden" name="variantId" value={variantId} />

      <div className="space-y-1">
        <p className="text-muted-foreground text-xs">Quantite</p>
        <Input
          name="quantity"
          value={String(qty)}
          inputMode="numeric"
          onChange={(e) => {
            const next = Number(e.target.value);
            if (!Number.isFinite(next)) return;
            setQty(Math.max(1, Math.min(99, Math.floor(next))));
          }}
          className="w-24"
          aria-label="Quantite"
        />
      </div>

      <SubmitButton label={`Ajouter au panier • ${priceLabel}`} />

      <Button asChild type="button" variant="outline">
        <Link href="/cart">Voir le panier</Link>
      </Button>
    </form>
  );
}

