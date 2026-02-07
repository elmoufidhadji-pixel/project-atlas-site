"use client";

import * as React from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { formatMoney } from "@/lib/pricing";
import { useCartStore } from "@/lib/cart-store";
import type { Product } from "@/lib/types";

export function AddToCart({ product, defaultQty = 1 }: { product: Product; defaultQty?: number }) {
  const router = useRouter();
  const add = useCartStore((s) => s.add);

  const [qty, setQty] = React.useState(defaultQty);
  const [open, setOpen] = React.useState(false);

  return (
    <>
      <div className="flex flex-wrap items-end gap-2">
        <div className="space-y-1">
          <p className="text-muted-foreground text-xs">Quantité</p>
          <Input
            value={String(qty)}
            inputMode="numeric"
            onChange={(e) => {
              const next = Number(e.target.value);
              if (!Number.isFinite(next)) return;
              setQty(Math.max(1, Math.min(99, Math.floor(next))));
            }}
            className="w-24"
            aria-label="Quantité"
          />
        </div>
        <Button
          type="button"
          onClick={() => {
            add(product, qty);
            setOpen(true);
          }}
        >
          Ajouter au panier • {formatMoney(product.price)}
        </Button>
        <Button type="button" variant="outline" onClick={() => router.push("/cart")}>
          Voir le panier
        </Button>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Ajouté au panier</DialogTitle>
            <DialogDescription>
              {product.name} × {qty} (mock).
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Continuer
            </Button>
            <Button
              onClick={() => {
                setOpen(false);
                router.push("/cart");
              }}
            >
              Aller au panier
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
