"use client";

import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatMoney } from "@/lib/pricing";
import { useCartStore } from "@/lib/cart-store";

export default function CartPage() {
  const lines = useCartStore((s) => s.lines);
  const updateQty = useCartStore((s) => s.updateQty);
  const remove = useCartStore((s) => s.remove);
  const clear = useCartStore((s) => s.clear);
  const subtotalAmount = lines.reduce((acc, l) => acc + l.price.amount * l.qty, 0);
  const subtotal = { amount: subtotalAmount, currency: "EUR" as const };

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-12">
        <Badge variant="secondary">Panier</Badge>
        <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">Votre panier est vide</h1>
        <p className="text-muted-foreground text-base leading-relaxed">
          Ajoutez un produit depuis le shop. Tout est simulé pour ce prototype.
        </p>
        <Button asChild>
          <Link href="/shop">Aller au shop</Link>
        </Button>
      </div>
    );
  }

  const totalItems = lines.reduce((acc, l) => acc + l.qty, 0);

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-12">
      <header className="space-y-3">
        <Badge variant="secondary">Panier</Badge>
        <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">Votre panier</h1>
        <p className="text-muted-foreground text-sm">
          {totalItems} article{totalItems > 1 ? "s" : ""} (mock)
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr] lg:items-start">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Articles</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Produit</TableHead>
                  <TableHead>Prix</TableHead>
                  <TableHead>Qté</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                  <TableHead className="text-right"> </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {lines.map((line) => (
                  <TableRow key={line.product_id}>
                    <TableCell>
                      <Link href={`/shop/${line.handle}`} className="font-semibold hover:underline">
                        {line.name}
                      </Link>
                    </TableCell>
                    <TableCell>{formatMoney(line.price)}</TableCell>
                    <TableCell>
                      <Input
                        value={String(line.qty)}
                        inputMode="numeric"
                        className="w-20"
                        aria-label={`Quantité pour ${line.name}`}
                        onChange={(e) => updateQty(line.product_id, Number(e.target.value))}
                      />
                    </TableCell>
                    <TableCell className="text-right">
                      {formatMoney({ ...line.price, amount: line.price.amount * line.qty })}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" onClick={() => remove(line.product_id)}>
                        Retirer
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            <div className="flex flex-wrap justify-between gap-2">
              <Button variant="ghost" onClick={clear}>
                Vider le panier
              </Button>
              <Button asChild variant="outline">
                <Link href="/shop">Continuer les achats</Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Récapitulatif</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <div className="flex items-center justify-between gap-3">
              <span className="text-muted-foreground">Sous-total</span>
              <span className="font-semibold">{formatMoney(subtotal)}</span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-muted-foreground">Livraison</span>
              <span className="font-semibold">Calculée au checkout</span>
            </div>
            <Separator />
            <div className="flex items-center justify-between gap-3">
              <span className="text-muted-foreground">Total</span>
              <span className="text-lg font-semibold">{formatMoney(subtotal)}</span>
            </div>
            <Button asChild className="w-full">
              <Link href="/checkout">Passer au checkout</Link>
            </Button>
            <p className="text-muted-foreground text-xs leading-relaxed">
              Checkout simulé (pas de paiement). Conçu pour illustrer le parcours et l’architecture.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
