import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export default function ReturnsPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-8 px-4 py-12">
      <header className="space-y-3">
        <Badge variant="secondary">Légal</Badge>
        <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">
          Retours & remboursements (mock)
        </h1>
        <p className="text-muted-foreground text-sm leading-relaxed">
          Page d’exemple. Les retours ne sont pas réellement traités ici.
        </p>
      </header>

      <Separator />

      <div className="text-muted-foreground space-y-4 text-sm leading-relaxed">
        <p>
          Dans un projet réel, cette page expliquerait: délais, état du produit, frais, étiquettes
          de retour, remboursement, et exceptions.
        </p>
        <p>
          Pour ce prototype, l’objectif est d’illustrer la structure des routes et la cohérence UX.
        </p>
      </div>
    </div>
  );
}
