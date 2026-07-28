'use client';

import { useEffect, useState } from 'react';
import { CheckCircle2, Info, Pencil } from 'lucide-react';
import { Modal } from '@/components/ui/modal';
import { Button } from '@/components/ui/button';
import { OtpInput } from '@/components/ui/otp-input';
import { useCountdown } from '@/hooks/use-countdown';
import { maskPhone } from '@/lib/validation';

const DEMO_CODE = '123456';
const RESEND_SECONDS = 30;

export function OtpModal({
  open,
  phone,
  onClose,
  onVerified,
  onEditNumber,
}: {
  open: boolean;
  phone: string;
  onClose: () => void;
  onVerified: () => void;
  onEditNumber: () => void;
}) {
  const [code, setCode] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const { remaining, restart, isFinished } = useCountdown(RESEND_SECONDS);

  useEffect(() => {
    if (open) {
      setCode('');
      setStatus('idle');
      restart(RESEND_SECONDS);
    }
  }, [open, restart]);

  function handleValidate() {
    if (code === DEMO_CODE) {
      setStatus('success');
      // Court délai pour montrer l'état de succès avant fermeture.
      window.setTimeout(() => {
        onVerified();
      }, 650);
    } else {
      setStatus('error');
    }
  }

  const footer = (
    <div className="flex flex-col gap-2">
      <Button
        onClick={handleValidate}
        disabled={code.length < 6 || status === 'success'}
        loading={status === 'success'}
        size="lg"
        className="w-full"
      >
        {status === 'success' ? 'Vérifié' : 'Vérifier le code'}
      </Button>
      <button
        type="button"
        onClick={onEditNumber}
        className="flex items-center justify-center gap-1.5 rounded-lg py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
        Modifier le numéro
      </button>
    </div>
  );

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Vérification du numéro"
      description={`Nous avons envoyé un code au ${maskPhone(phone)}`}
      footer={footer}
    >
      <div className="flex flex-col gap-5">
        {status === 'success' ? (
          <div className="flex flex-col items-center gap-2 py-4 text-center">
            <CheckCircle2 className="h-12 w-12 text-success animate-check-pop" aria-hidden="true" />
            <p className="font-semibold">Numéro vérifié</p>
          </div>
        ) : (
          <>
            <OtpInput
              value={code}
              onChange={(v) => {
                setCode(v);
                if (status === 'error') setStatus('idle');
              }}
              autoFocus
              hasError={status === 'error'}
              ariaDescribedBy={status === 'error' ? 'otp-error' : 'otp-help'}
            />

            {status === 'error' ? (
              <p id="otp-error" role="alert" className="text-center text-sm font-medium text-destructive">
                Code incorrect. Pour la démonstration, saisissez <strong>123456</strong>.
              </p>
            ) : (
              <p id="otp-help" className="text-center text-sm text-muted-foreground">
                {isFinished ? (
                  <button
                    type="button"
                    onClick={() => {
                      restart(RESEND_SECONDS);
                      setCode('');
                      setStatus('idle');
                    }}
                    className="font-semibold text-primary underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
                  >
                    Renvoyer le code
                  </button>
                ) : (
                  <>Renvoyer le code dans {remaining}s</>
                )}
              </p>
            )}

            <div className="flex items-start gap-2 rounded-xl border border-border bg-accent/40 px-3.5 py-2.5 text-xs text-muted-foreground">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>
                SMS simulé pour la démonstration : aucun message réel n’est envoyé. Le code de test est{' '}
                <strong>123456</strong>.
              </span>
            </div>
          </>
        )}
      </div>
    </Modal>
  );
}
