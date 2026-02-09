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
import { shopifyMoneyToMoney } from "@/lib/shopify/convert";
import { shopifyRemoveCartLineAction, shopifyUpdateCartLineQtyAction } from "@/lib/shopify/actions";
import { getCart } from "@/lib/shopify/cart";
import { isShopifyConfigured } from "@/lib/shopify/config";

export const dynamic = "force-dynamic";

export default async function CartPage() {
  if (!isShopifyConfigured()) {
    return (
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-12">
        <Badge variant="secondary">Panier</Badge>
        <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">Panier Shopify</h1>
        <p className="text-muted-foreground text-base leading-relaxed">
          Configuration requise: ajoutez <code>SHOPIFY_STORE_DOMAIN</code> et{" "}
          <code>SHOPIFY_STOREFRONT_ACCESS_TOKEN</code> dans <code>.env.local</code>.
        </p>
        <Button asChild>
          <Link href="/shop">Aller au shop</Link>
        </Button>
      </div>
    );
  }

  const cart = await getCart();
  const lines = cart?.lines.nodes ?? [];

  if (!cart || lines.length === 0) {
    return (
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-12">
        <Badge variant="secondary">Panier</Badge>
        <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">Votre panier est vide</h1>
        <p className="text-muted-foreground text-base leading-relaxed">
          Ajoutez un produit depuis le shop.
        </p>
        <Button asChild>
          <Link href="/shop">Aller au shop</Link>
        </Button>
      </div>
    );
  }

  const subtotal = shopifyMoneyToMoney(cart.cost.subtotalAmount);
  const total = shopifyMoneyToMoney(cart.cost.totalAmount);

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-12">
      <header className="space-y-3">
        <Badge variant="secondary">Panier</Badge>
        <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">Votre panier</h1>
        <p className="text-muted-foreground text-sm">{cart.totalQuantity} article(s)</p>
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
                  <TableHead>Qte</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                  <TableHead className="text-right"> </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {lines.map((line) => {
                  const unit = shopifyMoneyToMoney(line.merchandise.price);
                  const lineTotal = { ...unit, amount: unit.amount * line.quantity };
                  return (
                    <TableRow key={line.id}>
                      <TableCell>
                        <Link
                          href={`/shop/${line.merchandise.product.handle}`}
                          className="font-semibold hover:underline"
                        >
                          {line.merchandise.product.title}
                        </Link>
                        <p className="text-muted-foreground mt-1 text-xs">{line.merchandise.title}</p>
                      </TableCell>
                      <TableCell>{formatMoney(unit)}</TableCell>
                      <TableCell>
                        <form action={shopifyUpdateCartLineQtyAction} className="flex items-end gap-2">
                          <input type="hidden" name="lineId" value={line.id} />
                          <Input
                            name="quantity"
                            defaultValue={String(line.quantity)}
                            inputMode="numeric"
                            className="w-20"
                            aria-label={`Quantite pour ${line.merchandise.product.title}`}
                          />
                          <Button type="submit" variant="outline">
                            OK
                          </Button>
                        </form>
                      </TableCell>
                      <TableCell className="text-right">{formatMoney(lineTotal)}</TableCell>
                      <TableCell className="text-right">
                        <form action={shopifyRemoveCartLineAction}>
                          <input type="hidden" name="lineId" value={line.id} />
                          <Button type="submit" variant="ghost">
                            Retirer
                          </Button>
                        </form>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>

            <div className="flex flex-wrap justify-end gap-2">
              <Button asChild variant="outline">
                <Link href="/shop">Continuer les achats</Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Recapitulatif</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <div className="flex items-center justify-between gap-3">
              <span className="text-muted-foreground">Sous-total</span>
              <span className="font-semibold">{formatMoney(subtotal)}</span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-muted-foreground">Livraison</span>
              <span className="font-semibold">Calculee au checkout</span>
            </div>
            <Separator />
            <div className="flex items-center justify-between gap-3">
              <span className="text-muted-foreground">Total</span>
              <span className="text-lg font-semibold">{formatMoney(total)}</span>
            </div>
            <Button asChild className="w-full">
              <Link href="/checkout">Passer au checkout</Link>
            </Button>
            <p className="text-muted-foreground text-xs leading-relaxed">
              Le paiement s&apos;effectue sur Shopify Checkout.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
