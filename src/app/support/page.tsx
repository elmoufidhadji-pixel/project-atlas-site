import Link from "next/link";

import { SupportSearch } from "@/components/support-search";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SUPPORT_ARTICLES } from "@/data/supportArticles";

export default function SupportPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-12">
      <header className="space-y-3">
        <Badge variant="secondary">Support</Badge>
        <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">Centre d’aide</h1>
        <p className="text-muted-foreground max-w-2xl text-base leading-relaxed md:text-lg">
          Recherchez un article ou lancez un diagnostic guidé. Contenu en MDX local (mock).
        </p>
        <div className="flex flex-wrap gap-2">
          <Button asChild>
            <Link href="/support/diagnostic">Diagnostic guidé</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/account/support">Mes tickets (mock)</Link>
          </Button>
        </div>
      </header>

      <SupportSearch articles={SUPPORT_ARTICLES} />
    </div>
  );
}
