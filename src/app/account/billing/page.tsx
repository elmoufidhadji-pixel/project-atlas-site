import { AccountNav } from "@/components/account-nav";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { requireDemoSession } from "@/lib/auth";

export default async function AccountBillingPage() {
  await requireDemoSession();

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-12">
      <header className="space-y-3">
        <Badge variant="secondary">Compte</Badge>
        <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">Facturation</h1>
        <p className="text-muted-foreground max-w-2xl text-base leading-relaxed md:text-lg">
          Page mock: moyens de paiement, adresse de facturation, TVA, etc.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[260px_1fr] lg:items-start">
        <AccountNav current="billing" />

        <main className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Moyen de paiement</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground text-sm leading-relaxed">
              Paiement simulé. Dans une version réelle, cette zone serait gérée via un PSP (ex:
              Stripe) et des webhooks.
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Adresse de facturation</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground text-sm leading-relaxed">
              Atlas Demo — 10 rue des Cartes — 75000 Paris — France
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
