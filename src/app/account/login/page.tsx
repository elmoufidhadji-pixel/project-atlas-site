import Link from "next/link";
import { redirect } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { setDemoSession } from "@/lib/auth";

async function loginAction() {
  "use server";
  await setDemoSession();
  redirect("/account");
}

export default function AccountLoginPage() {
  return (
    <div className="mx-auto max-w-md space-y-8 px-4 py-12">
      <header className="space-y-3">
        <Badge variant="secondary">Compte</Badge>
        <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">Se connecter</h1>
        <p className="text-muted-foreground text-sm leading-relaxed">
          Auth simulée via cookie. Dans un projet réel: backend, MFA, SSO et gestion de session.
        </p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Connexion démo</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <form action={loginAction} className="space-y-3">
            <div className="space-y-1">
              <label htmlFor="email" className="text-sm font-semibold">
                Email
              </label>
              <Input id="email" name="email" type="email" defaultValue="demo@atlas.test" />
            </div>
            <div className="space-y-1">
              <label htmlFor="password" className="text-sm font-semibold">
                Mot de passe
              </label>
              <Input id="password" name="password" type="password" defaultValue="••••••••" />
            </div>
            <Button type="submit" className="w-full">
              Continuer (mock)
            </Button>
          </form>

          <Button asChild variant="outline" className="w-full">
            <Link href="/support">Besoin d’aide</Link>
          </Button>

          <p className="text-muted-foreground text-xs leading-relaxed">
            En continuant, vous acceptez les{" "}
            <Link className="underline underline-offset-4" href="/legal/terms">
              conditions
            </Link>{" "}
            (mock).
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
