import { Info } from 'lucide-react';

export function DevPanelHint() {
  return (
    <p className="flex items-start gap-2 px-1 text-xs text-muted-foreground">
      <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>
        Prototype de démonstration : paiement, SMS et envoi de commande sont entièrement simulés.
        Utilisez le bouton « Démo » en bas à gauche pour tester différents scénarios.
      </span>
    </p>
  );
}
