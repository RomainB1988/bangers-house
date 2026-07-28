import { Header } from './header';
import { ModeBar } from './mode-bar';
import { Stepper, type StepKey } from './stepper';

/** Ossature commune des écrans du parcours (hors accueil). */
export function AppShell({
  children,
  step,
  backHref,
  title,
  showModeBar = true,
  showStepper = true,
}: {
  children: React.ReactNode;
  step?: StepKey;
  backHref?: string;
  title?: string;
  showModeBar?: boolean;
  showStepper?: boolean;
}) {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header backHref={backHref} title={title} />
      {showModeBar && <ModeBar />}
      {showStepper && step && (
        <div className="border-b border-border/60">
          <Stepper current={step} />
        </div>
      )}
      <main id="contenu" className="flex-1">
        {children}
      </main>
    </div>
  );
}
