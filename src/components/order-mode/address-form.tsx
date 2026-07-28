'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { FieldError } from '@/components/ui/misc';
import { addressSchema, type AddressFormValues } from '@/lib/validation';
import type { Address } from '@/types/order';

export function AddressForm({
  defaultValues,
  onValidSubmit,
  submitLabel = "Valider l'adresse",
}: {
  defaultValues?: Partial<Address>;
  onValidSubmit: (address: Address) => void;
  submitLabel?: string;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AddressFormValues>({
    resolver: zodResolver(addressSchema),
    defaultValues: {
      street: defaultValues?.street ?? '',
      postalCode: defaultValues?.postalCode ?? '',
      city: defaultValues?.city ?? '',
      complement: defaultValues?.complement ?? '',
      floor: defaultValues?.floor ?? '',
      building: defaultValues?.building ?? '',
      accessCode: defaultValues?.accessCode ?? '',
      courierInstructions: defaultValues?.courierInstructions ?? '',
    },
  });

  return (
    <form
      onSubmit={handleSubmit((values) => onValidSubmit(values))}
      className="flex flex-col gap-4"
      noValidate
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-[1fr_140px]">
        <div>
          <Label htmlFor="street">Adresse</Label>
          <Input
            id="street"
            autoComplete="street-address"
            placeholder="18 rue des Braises"
            aria-invalid={!!errors.street}
            aria-describedby={errors.street ? 'street-error' : undefined}
            className="mt-1.5"
            {...register('street')}
          />
          <FieldError id="street-error">{errors.street?.message}</FieldError>
        </div>
        <div>
          <Label htmlFor="postalCode">Code postal</Label>
          <Input
            id="postalCode"
            inputMode="numeric"
            autoComplete="postal-code"
            placeholder="75011"
            aria-invalid={!!errors.postalCode}
            aria-describedby={errors.postalCode ? 'postal-error' : undefined}
            className="mt-1.5"
            {...register('postalCode')}
          />
          <FieldError id="postal-error">{errors.postalCode?.message}</FieldError>
        </div>
      </div>

      <div>
        <Label htmlFor="city">Ville</Label>
        <Input
          id="city"
          autoComplete="address-level2"
          placeholder="Paris"
          aria-invalid={!!errors.city}
          aria-describedby={errors.city ? 'city-error' : undefined}
          className="mt-1.5"
          {...register('city')}
        />
        <FieldError id="city-error">{errors.city?.message}</FieldError>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div>
          <Label htmlFor="building">Bâtiment</Label>
          <Input id="building" className="mt-1.5" placeholder="A" {...register('building')} />
        </div>
        <div>
          <Label htmlFor="floor">Étage</Label>
          <Input id="floor" className="mt-1.5" placeholder="3" {...register('floor')} />
        </div>
        <div className="col-span-2">
          <Label htmlFor="accessCode">Code d’accès</Label>
          <Input id="accessCode" className="mt-1.5" placeholder="A1234" {...register('accessCode')} />
        </div>
      </div>

      <div>
        <Label htmlFor="complement">Complément d’adresse</Label>
        <Input
          id="complement"
          className="mt-1.5"
          placeholder="Interphone au nom de…"
          {...register('complement')}
        />
      </div>

      <div>
        <Label htmlFor="courierInstructions">Instructions pour le livreur</Label>
        <Textarea
          id="courierInstructions"
          className="mt-1.5"
          placeholder="Sonner en bas, laisser devant la porte…"
          aria-invalid={!!errors.courierInstructions}
          aria-describedby={errors.courierInstructions ? 'courier-error' : undefined}
          {...register('courierInstructions')}
        />
        <FieldError id="courier-error">{errors.courierInstructions?.message}</FieldError>
      </div>

      <Button type="submit" className="w-full sm:w-auto sm:self-start">
        {submitLabel}
      </Button>
    </form>
  );
}
