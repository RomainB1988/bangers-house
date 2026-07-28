'use client';

import { Modal } from '@/components/ui/modal';
import { AddressForm } from '@/components/order-mode/address-form';
import { ZoneStatus } from '@/components/order-mode/zone-status';
import { useOrderStore } from '@/stores/order-store';

/** Modification d'adresse au récapitulatif, sans quitter le parcours. */
export function EditAddressModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const address = useOrderStore((s) => s.address);
  const addressZone = useOrderStore((s) => s.addressZone);
  const addressZoneMessage = useOrderStore((s) => s.addressZoneMessage);
  const setAddress = useOrderStore((s) => s.setAddress);

  return (
    <Modal open={open} onClose={onClose} title="Modifier l’adresse de livraison">
      <div className="flex flex-col gap-4">
        {address && addressZone && addressZoneMessage && (
          <ZoneStatus status={addressZone} message={addressZoneMessage} />
        )}
        <AddressForm
          defaultValues={address ?? undefined}
          submitLabel="Enregistrer l’adresse"
          onValidSubmit={(next) => {
            setAddress(next);
            onClose();
          }}
        />
      </div>
    </Modal>
  );
}
