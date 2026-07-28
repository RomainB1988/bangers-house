'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { Logo } from './logo';

export function Header({
  backHref,
  title,
}: {
  /** Lien de retour ; si absent, un bouton « précédent » utilise l'historique. */
  backHref?: string;
  title?: string;
}) {
  const router = useRouter();

  return (
    <header className="sticky top-0 z-30 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="container flex h-14 items-center gap-3">
        {backHref !== undefined || title ? (
          backHref ? (
            <Link
              href={backHref}
              className="flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label="Retour"
            >
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => router.back()}
              className="flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label="Retour"
            >
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            </button>
          )
        ) : null}

        {title ? (
          <h1 className="font-display text-base font-semibold tracking-tight">{title}</h1>
        ) : (
          <Link href="/" className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <Logo />
          </Link>
        )}
      </div>
    </header>
  );
}
