import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-8 px-4 py-12">
      <header className="space-y-3">
        <Badge variant="secondary">Légal</Badge>
        <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">
          Conditions d’utilisation (mock)
        </h1>
        <p className="text-muted-foreground text-sm leading-relaxed">
          Page d’exemple. Aucun achat réel n’est effectué sur ce prototype.
        </p>
      </header>

      <Separator />

      <div className="text-muted-foreground space-y-4 text-sm leading-relaxed">
        <p>
          Ce site est un prototype technique (Next.js + TS + Tailwind + shadcn/ui) avec données
          mock.
        </p>
        <p>
          Le “shop”, le panier et le checkout sont simulés. Les informations produits sont
          indicatives et ne représentent pas des spécifications contractuelles.
        </p>
        <p>
          Dans un projet réel, cette page préciserait: prix, paiement, livraison, garanties,
          limitation de responsabilité et juridiction.
        </p>
      </div>
    </div>
  );
}
