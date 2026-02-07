import Link from "next/link";

import { QuizWizard } from "@/components/quiz-wizard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function QuizPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-12">
      <header className="space-y-3">
        <Badge variant="secondary">Quiz</Badge>
        <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">Trouver le bon modèle</h1>
        <p className="text-muted-foreground max-w-2xl text-base leading-relaxed md:text-lg">
          3–5 questions, une recommandation, une alternative et un CTA vers le shop.
        </p>
        <div className="flex flex-wrap gap-2">
          <Button asChild variant="outline">
            <Link href="/trackers">Voir les trackers</Link>
          </Button>
        </div>
      </header>

      <QuizWizard />
    </div>
  );
}
