import Link from "next/link";

import { AccountNav } from "@/components/account-nav";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  ACCOUNT_DEVICES,
  ACCOUNT_ORDERS,
  ACCOUNT_SUBSCRIPTIONS,
  ACCOUNT_TICKETS,
} from "@/data/accountMocks";
import { formatMoney } from "@/lib/pricing";
import { requireDemoSession } from "@/lib/auth";

export default async function AccountOverviewPage() {
  await requireDemoSession();

  const lastOrder = ACCOUNT_ORDERS[0];
  const deviceCount = ACCOUNT_DEVICES.length;
  const ticketOpen = ACCOUNT_TICKETS.filter((t) => t.status !== "resolved").length;

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-12">
      <header className="space-y-3">
        <Badge variant="secondary">Compte</Badge>
        <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">Aperçu</h1>
        <p className="text-muted-foreground max-w-2xl text-base leading-relaxed md:text-lg">
          Portail compte simulé: commandes, abonnements, appareils et support.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[260px_1fr] lg:items-start">
        <AccountNav current="overview" />

        <main className="space-y-6">
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Appareils</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="text-2xl font-semibold">{deviceCount}</p>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/account/devices">Gérer</Link>
                </Button>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Tickets</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="text-2xl font-semibold">{ticketOpen}</p>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/account/support">Voir</Link>
                </Button>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Abonnements</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="text-2xl font-semibold">{ACCOUNT_SUBSCRIPTIONS.length}</p>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/account/subscriptions">Gérer</Link>
                </Button>
              </CardContent>
            </Card>
          </div>

          <Separator />

          <Card>
            <CardHeader className="space-y-2">
              <CardTitle className="text-base">Dernière commande</CardTitle>
              <p className="text-muted-foreground text-sm">
                ID {lastOrder.id} · {lastOrder.date}
              </p>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div className="space-y-2">
                {lastOrder.items.map((it) => (
                  <div key={it.product_id} className="flex items-start justify-between gap-3">
                    <p className="text-muted-foreground">
                      {it.name} × {it.qty}
                    </p>
                    <p className="font-semibold">
                      {formatMoney({ ...it.unit_price, amount: it.unit_price.amount * it.qty })}
                    </p>
                  </div>
                ))}
              </div>
              <Separator />
              <div className="flex items-center justify-between gap-3">
                <span className="text-muted-foreground">Total</span>
                <span className="text-lg font-semibold">{formatMoney(lastOrder.total)}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button asChild>
                  <Link href="/account/orders">Voir toutes les commandes</Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/support">Support</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
