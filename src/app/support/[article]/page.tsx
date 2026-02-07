import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/json-ld";
import { mdxComponents } from "@/components/mdx-components";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { getSupportArticleBySlug } from "@/data/supportArticles";
import { loadMdxFile } from "@/lib/mdx";
import { absoluteUrl } from "@/lib/seo";
import { MDXRemote } from "next-mdx-remote/rsc";

export async function generateMetadata({
  params,
}: {
  params?: Promise<{ article: string }> | { article: string };
}): Promise<Metadata> {
  const { article } = await Promise.resolve(params ?? { article: "" });
  const meta = getSupportArticleBySlug(article);
  if (!meta) return {};

  const url = absoluteUrl(`/support/${meta.slug}`);
  return {
    title: meta.title,
    description: meta.summary,
    alternates: { canonical: url },
    openGraph: { title: meta.title, description: meta.summary, url },
  };
}

export default async function SupportArticlePage({
  params,
}: {
  params?: Promise<{ article: string }> | { article: string };
}) {
  const { article } = await Promise.resolve(params ?? { article: "" });
  const meta = getSupportArticleBySlug(article);
  if (!meta) notFound();

  const { content } = await loadMdxFile(meta.body_mdx_path);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Support", item: absoluteUrl("/support") },
      {
        "@type": "ListItem",
        position: 3,
        name: meta.title,
        item: absoluteUrl(`/support/${meta.slug}`),
      },
    ],
  };

  return (
    <div className="mx-auto max-w-3xl space-y-8 px-4 py-12">
      <JsonLd data={breadcrumbJsonLd} />

      <header className="space-y-3">
        <p className="text-muted-foreground text-sm">
          <Link href="/support" className="hover:underline">
            Support
          </Link>{" "}
          / {meta.title}
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary">{meta.category}</Badge>
          <Badge variant="outline">MDX</Badge>
        </div>
        <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">{meta.title}</h1>
        <p className="text-muted-foreground text-base leading-relaxed md:text-lg">{meta.summary}</p>
      </header>

      <Separator />

      <article className="space-y-4">
        <MDXRemote source={content} components={mdxComponents} />
      </article>
    </div>
  );
}
