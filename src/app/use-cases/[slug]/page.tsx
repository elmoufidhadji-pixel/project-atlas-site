import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/json-ld";
import { mdxComponents } from "@/components/mdx-components";
import { ProductCard } from "@/components/product-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { getProductBySlug } from "@/data/products";
import { getUseCaseBySlug } from "@/data/useCases";
import { loadMdxFile } from "@/lib/mdx";
import { absoluteUrl } from "@/lib/seo";
import { MDXRemote } from "next-mdx-remote/rsc";

export async function generateMetadata({
  params,
}: {
  params?: Promise<{ slug: string }> | { slug: string };
}): Promise<Metadata> {
  const { slug } = await Promise.resolve(params ?? { slug: "" });
  const useCase = getUseCaseBySlug(slug);
  if (!useCase) return {};

  const url = absoluteUrl(`/use-cases/${useCase.slug}`);
  return {
    title: useCase.title,
    description: useCase.summary,
    alternates: { canonical: url },
    openGraph: { title: useCase.title, description: useCase.summary, url },
  };
}

export default async function UseCasePage({
  params,
}: {
  params?: Promise<{ slug: string }> | { slug: string };
}) {
  const { slug } = await Promise.resolve(params ?? { slug: "" });
  const useCase = getUseCaseBySlug(slug);
  if (!useCase) notFound();

  const { content } = await loadMdxFile(useCase.body_mdx_path);
  const recommended = useCase.recommended_products
    .map((s) => getProductBySlug(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-12">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Accueil", item: absoluteUrl("/") },
            { "@type": "ListItem", position: 2, name: "Trackers", item: absoluteUrl("/trackers") },
            {
              "@type": "ListItem",
              position: 3,
              name: useCase.title,
              item: absoluteUrl(`/use-cases/${useCase.slug}`),
            },
          ],
        }}
      />

      <header className="space-y-3">
        <p className="text-muted-foreground text-sm">
          <Link href="/" className="hover:underline">
            Accueil
          </Link>{" "}
          / Use cases / {useCase.title}
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary">Use case</Badge>
          <Badge variant="outline">MDX</Badge>
        </div>
        <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">{useCase.title}</h1>
        <p className="text-muted-foreground max-w-2xl text-base leading-relaxed md:text-lg">
          {useCase.summary}
        </p>
        <div className="flex flex-wrap gap-2">
          <Button asChild>
            <Link href="/trackers">Voir les trackers</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/compare">Comparer</Link>
          </Button>
        </div>
      </header>

      <Separator />

      <article className="max-w-3xl space-y-4">
        <MDXRemote source={content} components={mdxComponents} />
      </article>

      {recommended.length > 0 ? (
        <>
          <Separator />
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight">Produits recommandés</h2>
            <div className="grid gap-4 md:grid-cols-3">
              {recommended.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        </>
      ) : null}
    </div>
  );
}
