"use client";

import * as React from "react";
import Link from "next/link";

import { ProductCard } from "@/components/product-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PRODUCTS } from "@/data/products";

type QuizChoiceId = "target" | "priority" | "where" | "frequency";

type QuizState = Partial<Record<QuizChoiceId, string>>;

type Question = {
  id: QuizChoiceId;
  title: string;
  description: string;
  options: Array<{ value: string; label: string; hint: string }>;
};

const QUESTIONS: Question[] = [
  {
    id: "target",
    title: "Que voulez-vous suivre ?",
    description: "Choisissez l’usage principal. Le reste affine la recommandation.",
    options: [
      { value: "vehicle", label: "Véhicule", hint: "Voiture, utilitaire, usage quotidien" },
      { value: "bike", label: "Vélo", hint: "Stationnement, alertes, discrétion" },
      { value: "animal", label: "Animal", hint: "Zones sûres + activité" },
      { value: "assets", label: "Objets / actifs", hint: "Matériel, stockage, sac, etc." },
      { value: "pro", label: "Pro / flotte", hint: "Plusieurs actifs + reporting" },
    ],
  },
  {
    id: "priority",
    title: "Votre priorité n°1 ?",
    description: "Un bon choix dépend surtout de ce que vous ne voulez pas sacrifier.",
    options: [
      { value: "battery", label: "Autonomie", hint: "Moins de recharges, mode éco" },
      { value: "discreet", label: "Discrétion", hint: "Format compact, faible encombrement" },
      {
        value: "reports",
        label: "Reporting",
        hint: "Exports, zones horaires, suivi multi-appareils",
      },
      { value: "activity", label: "Activité", hint: "Routines, mouvement, repos (animal)" },
    ],
  },
  {
    id: "where",
    title: "Où l’utilisez-vous le plus ?",
    description: "La zone influence le choix et les attentes de couverture.",
    options: [
      { value: "fr-eu", label: "France / UE", hint: "Usage majoritairement régional" },
      { value: "mixed", label: "Mix UE + voyages", hint: "Déplacements ponctuels hors zone" },
      { value: "intl", label: "International", hint: "Priorité à l’itinérance" },
    ],
  },
  {
    id: "frequency",
    title: "À quelle fréquence voulez-vous une position ?",
    description: "Plus c’est fréquent, plus la conso augmente.",
    options: [
      { value: "sometimes", label: "Occasionnel", hint: "Alertes + checks ponctuels" },
      { value: "balanced", label: "Équilibré", hint: "Suivi régulier sans excès" },
      { value: "often", label: "Souvent", hint: "Trajets fréquents / flotte" },
    ],
  },
];

function scoreProduct(productSlug: string, state: QuizState) {
  const product = PRODUCTS.find((p) => p.slug === productSlug);
  if (!product) return -999;

  let score = 0;
  const target = state.target;
  const priority = state.priority;
  const where = state.where;
  const frequency = state.frequency;

  if (target === "animal") score += productSlug === "biotracker" ? 9 : -2;
  if (target === "bike") score += productSlug === "bike" ? 8 : productSlug === "mini" ? 4 : 0;
  if (target === "vehicle") score += productSlug === "classic" ? 6 : productSlug === "pro" ? 4 : 1;
  if (target === "assets") score += productSlug === "mini" ? 7 : productSlug === "classic" ? 5 : 2;
  if (target === "pro") score += productSlug === "pro" ? 10 : 0;

  if (priority === "battery") score += product.battery_range.typical_days[1] >= 28 ? 4 : 1;
  if (priority === "discreet")
    score += productSlug === "mini" ? 5 : productSlug === "biotracker" ? 3 : 0;
  if (priority === "reports") score += productSlug === "pro" ? 6 : 0;
  if (priority === "activity") score += productSlug === "biotracker" ? 6 : 0;

  if (where === "intl") score += productSlug === "pro" ? 5 : 0;
  if (where === "mixed") score += productSlug === "pro" ? 3 : 1;

  if (frequency === "often") score += productSlug === "pro" ? 3 : productSlug === "bike" ? 2 : 1;
  if (frequency === "sometimes") score += productSlug === "mini" ? 2 : 1;

  return score;
}

function recommendation(state: QuizState) {
  const scored = PRODUCTS.map((p) => ({
    slug: p.slug,
    score: scoreProduct(p.slug, state),
  })).sort((a, b) => b.score - a.score);

  const best = scored[0]?.slug ?? "classic";
  const alt = scored[1]?.slug ?? "mini";

  return {
    best: PRODUCTS.find((p) => p.slug === best)!,
    alternative: PRODUCTS.find((p) => p.slug === alt)!,
  };
}

export function QuizWizard() {
  const [step, setStep] = React.useState(0);
  const [state, setState] = React.useState<QuizState>({});

  const done = step >= QUESTIONS.length;
  const current = QUESTIONS[step];

  const result = React.useMemo(() => (done ? recommendation(state) : null), [done, state]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="space-y-1">
          <p className="text-sm font-semibold tracking-tight">Quiz</p>
          <p className="text-muted-foreground text-sm">
            {done ? "Résultat" : `Question ${step + 1} / ${QUESTIONS.length}`}
          </p>
        </div>
        <Badge variant="secondary">Mock</Badge>
      </div>

      {!done && current ? (
        <Card>
          <CardHeader className="space-y-2">
            <CardTitle className="text-xl">{current.title}</CardTitle>
            <p className="text-muted-foreground text-sm">{current.description}</p>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid gap-2 sm:grid-cols-2">
              {current.options.map((opt) => {
                const active = state[current.id] === opt.value;
                return (
                  <Button
                    key={opt.value}
                    type="button"
                    variant={active ? "default" : "outline"}
                    className="h-auto justify-start py-3 text-left whitespace-normal"
                    onClick={() => {
                      setState((s) => ({ ...s, [current.id]: opt.value }));
                    }}
                  >
                    <span className="space-y-1">
                      <span className="block text-sm font-semibold">{opt.label}</span>
                      <span className="text-muted-foreground block text-xs">{opt.hint}</span>
                    </span>
                  </Button>
                );
              })}
            </div>

            <div className="flex flex-wrap justify-between gap-2 pt-2">
              <Button
                type="button"
                variant="ghost"
                disabled={step === 0}
                onClick={() => setStep((s) => Math.max(0, s - 1))}
              >
                Retour
              </Button>
              <Button
                type="button"
                disabled={!state[current.id]}
                onClick={() => setStep((s) => s + 1)}
              >
                Continuer
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : null}

      {done && result ? (
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader className="space-y-2">
              <CardTitle className="text-xl">Recommandation</CardTitle>
              <p className="text-muted-foreground text-sm">
                Le meilleur match selon vos réponses (heuristique mock).
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <ProductCard product={result.best} />
              <div className="flex flex-wrap gap-2">
                <Button asChild>
                  <Link href={`/trackers/${result.best.slug}`}>Voir la page tracker</Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href={`/shop/${result.best.handle}`}>Aller au shop</Link>
                </Button>
              </div>
              <Button
                type="button"
                variant="ghost"
                onClick={() => {
                  setState({});
                  setStep(0);
                }}
              >
                Recommencer
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="space-y-2">
              <CardTitle className="text-xl">Alternative</CardTitle>
              <p className="text-muted-foreground text-sm">
                Un autre modèle plausible si vos contraintes changent.
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <ProductCard product={result.alternative} />
              <Button asChild variant="outline">
                <Link href={`/trackers/${result.alternative.slug}`}>Voir l’alternative</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      ) : null}
    </div>
  );
}
