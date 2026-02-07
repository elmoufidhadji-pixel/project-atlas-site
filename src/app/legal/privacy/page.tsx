import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-8 px-4 py-12">
      <header className="space-y-3">
        <Badge variant="secondary">Légal</Badge>
        <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">
          Politique de confidentialité (mock)
        </h1>
        <p className="text-muted-foreground text-sm leading-relaxed">
          Page d’exemple. Ce prototype ne collecte pas de données réelles de tracking.
        </p>
      </header>

      <Separator />

      <div className="text-muted-foreground space-y-4 text-sm leading-relaxed">
        <p>
          Atlas est un prototype. Les pages et données (commandes, appareils, tickets) sont
          simulées.
        </p>
        <p>
          Dans un projet réel, cette page détaillerait: base légale, finalités, conservation,
          sous-traitants, droits d’accès/suppression, et contact DPO.
        </p>
        <p>
          Besoin d’un exemple plus complet ? Consultez le{" "}
          <Link className="underline underline-offset-4" href="/support">
            support
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
