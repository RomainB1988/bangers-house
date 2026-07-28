import type { Metadata, Viewport } from 'next';
import './globals.css';
import { RESTAURANT } from '@/data/restaurant';
import { DevPanel } from '@/components/layout/dev-panel';
import { ScenarioSync } from '@/components/layout/scenario-sync';

export const metadata: Metadata = {
  title: `${RESTAURANT.name} — Commander en ligne`,
  description:
    'Prototype d’expérience de commande food-tech : heure précise, adresse modifiable, vérification téléphone. Étude UX personnelle.',
};

export const viewport: Viewport = {
  themeColor: '#e8480f',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className="min-h-dvh bg-background font-sans">
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          Aller au contenu principal
        </a>
        <ScenarioSync />
        {children}
        <DevPanel />
      </body>
    </html>
  );
}
