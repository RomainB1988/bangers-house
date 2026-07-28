'use client';

import { useState } from 'react';
import { Modal } from '@/components/ui/modal';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { FieldError } from '@/components/ui/misc';
import { isFrenchMobile, normalizePhone } from '@/lib/validation';
import { useOrderStore } from '@/stores/order-store';

/**
 * Modification du numéro au récapitulatif. Toute modification impose une nouvelle
 * vérification OTP (le numéro repasse à l'état non vérifié via setCustomer).
 */
export function EditPhoneModal({
  open,
  onClose,
  onRequestOtp,
}: {
  open: boolean;
  onClose: () => void;
  onRequestOtp: (normalizedPhone: string) => void;
}) {
  const customer = useOrderStore((s) => s.customer);
  const setCustomer = useOrderStore((s) => s.setCustomer);
  const [phone, setPhone] = useState(customer?.phone ?? '');
  const [error, setError] = useState<string | null>(null);

  function handleSubmit() {
    if (!isFrenchMobile(phone)) {
      setError('Un numéro mobile français valide (06 ou 07) est requis.');
      return;
    }
    if (!customer) return;
    const normalized = normalizePhone(phone)!;
    setCustomer({
      firstName: customer.firstName,
      lastName: customer.lastName,
      email: customer.email,
      phone: normalized,
    });
    onClose();
    onRequestOtp(normalized);
  }

  const footer = (
    <Button onClick={handleSubmit} size="lg" className="w-full">
      Envoyer un nouveau code
    </Button>
  );

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Modifier le numéro de téléphone"
      description="Un nouveau code de vérification sera envoyé (simulé)."
      footer={footer}
    >
      <div>
        <Label htmlFor="edit-phone">Nouveau numéro mobile</Label>
        <Input
          id="edit-phone"
          type="tel"
          autoComplete="tel"
          value={phone}
          onChange={(e) => {
            setPhone(e.target.value);
            if (error) setError(null);
          }}
          aria-invalid={!!error}
          aria-describedby={error ? 'edit-phone-error' : undefined}
          className="mt-1.5"
        />
        <FieldError id="edit-phone-error">{error}</FieldError>
      </div>
    </Modal>
  );
}
