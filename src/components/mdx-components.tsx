import Link from "next/link";

import type { AnchorHTMLAttributes, HTMLAttributes, LiHTMLAttributes } from "react";

type Props = HTMLAttributes<HTMLElement>;

export const mdxComponents = {
  h2: (props: Props) => (
    <h2
      {...props}
      className={`mt-8 text-xl font-semibold tracking-tight ${props.className ?? ""}`}
    />
  ),
  h3: (props: Props) => (
    <h3
      {...props}
      className={`mt-6 text-lg font-semibold tracking-tight ${props.className ?? ""}`}
    />
  ),
  p: (props: Props) => (
    <p
      {...props}
      className={`text-muted-foreground mt-3 text-sm leading-relaxed ${props.className ?? ""}`}
    />
  ),
  a: (props: AnchorHTMLAttributes<HTMLAnchorElement>) => {
    const href = props.href ?? "#";
    const isInternal = href.startsWith("/");
    const className = `text-foreground underline underline-offset-4 hover:opacity-80 ${props.className ?? ""}`;
    if (isInternal) {
      return (
        <Link href={href} className={className}>
          {props.children}
        </Link>
      );
    }
    return (
      <a {...props} href={href} className={className} target="_blank" rel="noopener noreferrer">
        {props.children}
      </a>
    );
  },
  ul: (props: React.HTMLAttributes<HTMLUListElement>) => (
    <ul
      {...props}
      className={`text-muted-foreground mt-3 list-disc space-y-2 pl-6 text-sm ${props.className ?? ""}`}
    />
  ),
  ol: (props: React.HTMLAttributes<HTMLOListElement>) => (
    <ol
      {...props}
      className={`text-muted-foreground mt-3 list-decimal space-y-2 pl-6 text-sm ${props.className ?? ""}`}
    />
  ),
  li: (props: LiHTMLAttributes<HTMLLIElement>) => (
    <li {...props} className={`leading-relaxed ${props.className ?? ""}`} />
  ),
  strong: (props: React.HTMLAttributes<HTMLElement>) => (
    <strong {...props} className={`text-foreground font-semibold ${props.className ?? ""}`} />
  ),
  code: (props: React.HTMLAttributes<HTMLElement>) => (
    <code
      {...props}
      className={`bg-muted rounded-md px-1.5 py-0.5 font-mono text-xs ${props.className ?? ""}`}
    />
  ),
};
