import Link from "next/link";

import { AccountNav } from "@/components/account-nav";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ACCOUNT_TICKETS } from "@/data/accountMocks";
import { requireDemoSession } from "@/lib/auth";

export default async function AccountSupportPage() {
  await requireDemoSession();

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-12">
      <header className="space-y-3">
        <Badge variant="secondary">Compte</Badge>
        <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">Support</h1>
        <p className="text-muted-foreground max-w-2xl text-base leading-relaxed md:text-lg">
          Tickets mock. Dans une version réelle: formulaires, pièces jointes et SLA.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[260px_1fr] lg:items-start">
        <AccountNav current="support" />

        <main className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <Button asChild>
              <Link href="/support/diagnostic">Diagnostic</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/support">Articles support</Link>
            </Button>
          </div>

          {ACCOUNT_TICKETS.map((t) => (
            <Card key={t.id}>
              <CardHeader className="space-y-1">
                <CardTitle className="text-base">{t.subject}</CardTitle>
                <p className="text-muted-foreground text-sm">
                  {t.id} · statut <span className="font-semibold">{t.status}</span> · dernière mise
                  à jour {t.last_update}
                </p>
              </CardHeader>
              <CardContent className="text-muted-foreground text-sm leading-relaxed">
                Ceci est un ticket mock. Dans une version réelle, vous verriez les messages, les
                pièces jointes et l’historique.
              </CardContent>
            </Card>
          ))}
        </main>
      </div>
    </div>
  );
}
