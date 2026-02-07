import Link from "next/link";

import { AccountNav } from "@/components/account-nav";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ACCOUNT_ORDERS } from "@/data/accountMocks";
import { formatMoney } from "@/lib/pricing";
import { requireDemoSession } from "@/lib/auth";

export default async function AccountOrdersPage() {
  await requireDemoSession();

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-12">
      <header className="space-y-3">
        <Badge variant="secondary">Compte</Badge>
        <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">Commandes</h1>
        <p className="text-muted-foreground max-w-2xl text-base leading-relaxed md:text-lg">
          Historique mock avec factures et suivi.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[260px_1fr] lg:items-start">
        <AccountNav current="orders" />

        <main className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Historique</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead>Tracking</TableHead>
                    <TableHead className="text-right">Facture</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {ACCOUNT_ORDERS.map((o) => (
                    <TableRow key={o.id}>
                      <TableCell className="font-semibold">{o.id}</TableCell>
                      <TableCell>{o.date}</TableCell>
                      <TableCell>{formatMoney(o.total)}</TableCell>
                      <TableCell className="text-muted-foreground text-xs">
                        {o.tracking_number}
                      </TableCell>
                      <TableCell className="text-right">
                        <Button asChild variant="outline" size="sm">
                          <a href={o.invoice_pdf_url} target="_blank" rel="noopener noreferrer">
                            PDF
                          </a>
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Button asChild variant="outline">
            <Link href="/support">Besoin d’aide</Link>
          </Button>
        </main>
      </div>
    </div>
  );
}
