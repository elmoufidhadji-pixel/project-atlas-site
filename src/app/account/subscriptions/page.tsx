import { AccountNav } from "@/components/account-nav";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ACCOUNT_SUBSCRIPTIONS } from "@/data/accountMocks";
import { planLabel } from "@/lib/pricing";
import { requireDemoSession } from "@/lib/auth";

export default async function AccountSubscriptionsPage() {
  await requireDemoSession();

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-12">
      <header className="space-y-3">
        <Badge variant="secondary">Compte</Badge>
        <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">Abonnements</h1>
        <p className="text-muted-foreground max-w-2xl text-base leading-relaxed md:text-lg">
          Gestion mock: pause, annulation et renouvellement.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[260px_1fr] lg:items-start">
        <AccountNav current="subscriptions" />

        <main className="space-y-4">
          {ACCOUNT_SUBSCRIPTIONS.map((s, idx) => (
            <Card key={`${s.plan}-${idx}`}>
              <CardHeader className="space-y-1">
                <CardTitle className="text-base">{planLabel(s.plan)}</CardTitle>
                <p className="text-muted-foreground text-sm">
                  Statut: <span className="font-semibold">{s.status}</span>
                </p>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-muted-foreground">Renouvellement</span>
                  <span className="font-semibold">{s.renewal_date}</span>
                </div>
                <Separator />
                <p className="text-muted-foreground text-xs leading-relaxed">
                  Dans un projet réel, cette page serait alimentée par un backend et un PSP. Ici,
                  tout est simulé.
                </p>
              </CardContent>
            </Card>
          ))}
        </main>
      </div>
    </div>
  );
}
