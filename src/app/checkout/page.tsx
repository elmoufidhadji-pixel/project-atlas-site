"use client";

import * as React from "react";
import Link from "next/link";

import { z } from "zod";

import { Badge } from "@/components/ui/badge";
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
import { Separator } from "@/components/ui/separator";
import { formatMoney } from "@/lib/pricing";
import { useCartStore } from "@/lib/cart-store";

const CheckoutSchema = z.object({
  email: z.string().email("Email invalide"),
  fullName: z.string().min(2, "Nom trop court"),
  address: z.string().min(5, "Adresse trop courte"),
  city: z.string().min(2, "Ville trop courte"),
  postalCode: z.string().min(4, "Code postal invalide"),
  country: z.string().min(2, "Pays requis"),
});

type CheckoutForm = z.infer<typeof CheckoutSchema>;

function randomOrderId() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let s = "";
  for (let i = 0; i < 10; i += 1) s += alphabet[Math.floor(Math.random() * alphabet.length)];
  return `ATLS-${s}`;
}

export default function CheckoutPage() {
  const lines = useCartStore((s) => s.lines);
  const subtotalAmount = lines.reduce((acc, l) => acc + l.price.amount * l.qty, 0);
  const subtotal = { amount: subtotalAmount, currency: "EUR" as const };
  const clear = useCartStore((s) => s.clear);

  const [open, setOpen] = React.useState(false);
  const [orderId, setOrderId] = React.useState<string>("");
  const [errors, setErrors] = React.useState<Partial<Record<keyof CheckoutForm, string>>>({});

  const [form, setForm] = React.useState<CheckoutForm>({
    email: "",
    fullName: "",
    address: "",
    city: "",
    postalCode: "",
    country: "France",
  });

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-12">
        <Badge variant="secondary">Checkout</Badge>
        <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">Rien à payer</h1>
        <p className="text-muted-foreground text-base leading-relaxed">
          Votre panier est vide. Ajoutez un produit puis revenez ici.
        </p>
        <Button asChild>
          <Link href="/shop">Aller au shop</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-12">
      <header className="space-y-3">
        <Badge variant="secondary">Checkout</Badge>
        <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">Paiement (mock)</h1>
        <p className="text-muted-foreground max-w-2xl text-base leading-relaxed md:text-lg">
          Formulaire simulé avec validation Zod. Aucun paiement réel n’est effectué.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
        <form
          className="space-y-4 rounded-xl border p-6"
          onSubmit={(e) => {
            e.preventDefault();
            const parsed = CheckoutSchema.safeParse(form);
            if (!parsed.success) {
              const next: Partial<Record<keyof CheckoutForm, string>> = {};
              for (const issue of parsed.error.issues) {
                const k = issue.path[0] as keyof CheckoutForm | undefined;
                if (k) next[k] = issue.message;
              }
              setErrors(next);
              return;
            }

            setErrors({});
            setOrderId(randomOrderId());
            setOpen(true);
          }}
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1">
              <label className="text-sm font-semibold" htmlFor="email">
                Email
              </label>
              <Input
                id="email"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                autoComplete="email"
              />
              {errors.email ? <p className="text-destructive text-xs">{errors.email}</p> : null}
            </div>
            <div className="space-y-1">
              <label className="text-sm font-semibold" htmlFor="fullName">
                Nom complet
              </label>
              <Input
                id="fullName"
                value={form.fullName}
                onChange={(e) => setForm((f) => ({ ...f, fullName: e.target.value }))}
                autoComplete="name"
              />
              {errors.fullName ? (
                <p className="text-destructive text-xs">{errors.fullName}</p>
              ) : null}
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-semibold" htmlFor="address">
              Adresse
            </label>
            <Input
              id="address"
              value={form.address}
              onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))}
              autoComplete="street-address"
            />
            {errors.address ? <p className="text-destructive text-xs">{errors.address}</p> : null}
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="space-y-1 sm:col-span-2">
              <label className="text-sm font-semibold" htmlFor="city">
                Ville
              </label>
              <Input
                id="city"
                value={form.city}
                onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))}
                autoComplete="address-level2"
              />
              {errors.city ? <p className="text-destructive text-xs">{errors.city}</p> : null}
            </div>
            <div className="space-y-1">
              <label className="text-sm font-semibold" htmlFor="postalCode">
                Code postal
              </label>
              <Input
                id="postalCode"
                value={form.postalCode}
                onChange={(e) => setForm((f) => ({ ...f, postalCode: e.target.value }))}
                autoComplete="postal-code"
              />
              {errors.postalCode ? (
                <p className="text-destructive text-xs">{errors.postalCode}</p>
              ) : null}
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-semibold" htmlFor="country">
              Pays
            </label>
            <Input
              id="country"
              value={form.country}
              onChange={(e) => setForm((f) => ({ ...f, country: e.target.value }))}
              autoComplete="country-name"
            />
            {errors.country ? <p className="text-destructive text-xs">{errors.country}</p> : null}
          </div>

          <Separator />

          <div className="flex flex-wrap justify-between gap-2">
            <Button asChild variant="outline">
              <Link href="/cart">Retour panier</Link>
            </Button>
            <Button type="submit">Valider (mock)</Button>
          </div>
        </form>

        <div className="space-y-4 rounded-xl border p-6 text-sm">
          <p className="text-base font-semibold">Récapitulatif</p>
          <div className="space-y-2">
            {lines.map((l) => (
              <div key={l.product_id} className="flex items-start justify-between gap-3">
                <p className="text-muted-foreground">
                  {l.name} × {l.qty}
                </p>
                <p className="font-semibold">
                  {formatMoney({ ...l.price, amount: l.price.amount * l.qty })}
                </p>
              </div>
            ))}
          </div>
          <Separator />
          <div className="flex items-center justify-between gap-3">
            <span className="text-muted-foreground">Sous-total</span>
            <span className="font-semibold">{formatMoney(subtotal)}</span>
          </div>
          <p className="text-muted-foreground text-xs leading-relaxed">
            Dans une version réelle, la TVA, la livraison et les moyens de paiement seraient
            calculés ici.
          </p>
        </div>
      </div>

      <Dialog
        open={open}
        onOpenChange={(v) => {
          setOpen(v);
          if (!v) {
            clear();
          }
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Commande confirmée (mock)</DialogTitle>
            <DialogDescription>
              Merci ! Votre commande simulée a été créée. ID:{" "}
              <span className="font-semibold">{orderId}</span>
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button asChild variant="outline">
              <Link href="/account/orders">Voir mes commandes</Link>
            </Button>
            <Button asChild>
              <Link href="/">Retour à l’accueil</Link>
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
