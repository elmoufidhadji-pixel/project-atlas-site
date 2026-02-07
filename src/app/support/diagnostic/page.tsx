import { DiagnosticWizard } from "@/components/diagnostic-wizard";
import { Badge } from "@/components/ui/badge";

export default function SupportDiagnosticPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-12">
      <header className="space-y-3">
        <Badge variant="secondary">Diagnostic</Badge>
        <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">
          Diagnostic guidé (mock)
        </h1>
        <p className="text-muted-foreground max-w-2xl text-base leading-relaxed md:text-lg">
          Un arbre décisionnel simple et non-bloquant: il propose des étapes et renvoie vers les
          bons articles.
        </p>
      </header>

      <DiagnosticWizard />
    </div>
  );
}
