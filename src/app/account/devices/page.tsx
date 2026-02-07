import { AccountNav } from "@/components/account-nav";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ACCOUNT_DEVICES } from "@/data/accountMocks";
import { requireDemoSession } from "@/lib/auth";

export default async function AccountDevicesPage() {
  await requireDemoSession();

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-12">
      <header className="space-y-3">
        <Badge variant="secondary">Compte</Badge>
        <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">Appareils</h1>
        <p className="text-muted-foreground max-w-2xl text-base leading-relaxed md:text-lg">
          Liste mock d’appareils liés au compte.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[260px_1fr] lg:items-start">
        <AccountNav current="devices" />

        <main className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Mes appareils</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Surnom</TableHead>
                    <TableHead>Modèle</TableHead>
                    <TableHead>Dernière vue</TableHead>
                    <TableHead>Batterie</TableHead>
                    <TableHead>Statut</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {ACCOUNT_DEVICES.map((d) => (
                    <TableRow key={d.id}>
                      <TableCell className="font-semibold">{d.nickname}</TableCell>
                      <TableCell>{d.model}</TableCell>
                      <TableCell className="text-muted-foreground text-xs">{d.last_seen}</TableCell>
                      <TableCell>{d.battery}%</TableCell>
                      <TableCell className="text-muted-foreground text-xs">{d.status}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
