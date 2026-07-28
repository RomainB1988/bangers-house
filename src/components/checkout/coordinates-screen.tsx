'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { AppShell } from '@/components/layout/app-shell';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { FieldError } from '@/components/ui/misc';
import { OtpModal } from '@/components/phone-verification/otp-modal';
import { customerSchema, normalizePhone, type CustomerFormValues } from '@/lib/validation';
import { useOrderStore } from '@/stores/order-store';
import { useHydrated } from '@/hooks/use-hydrated';

export function CoordinatesScreen() {
  const router = useRouter();
  const hydrated = useHydrated();
  const mode = useOrderStore((s) => s.mode);
  const cart = useOrderStore((s) => s.cart);
  const customer = useOrderStore((s) => s.customer);
  const verifiedPhone = useOrderStore((s) => s.verifiedPhone);
  const setCustomer = useOrderStore((s) => s.setCustomer);
  const markPhoneVerified = useOrderStore((s) => s.markPhoneVerified);

  const [showOtp, setShowOtp] = useState(false);
  const [pendingPhone, setPendingPhone] = useState('');

  const {
    register,
    handleSubmit,
    setFocus,
    formState: { errors },
  } = useForm<CustomerFormValues>({
    resolver: zodResolver(customerSchema),
    defaultValues: {
      firstName: customer?.firstName ?? '',
      lastName: customer?.lastName ?? '',
      email: customer?.email ?? '',
      phone: customer?.phone ?? '',
    },
  });

  useEffect(() => {
    if (hydrated && (!mode || cart.length === 0)) router.replace('/menu');
  }, [hydrated, mode, cart.length, router]);

  function onSubmit(values: CustomerFormValues) {
    setCustomer(values);
    const normalized = normalizePhone(values.phone) ?? values.phone;
    if (verifiedPhone === normalized) {
      router.push('/recapitulatif');
    } else {
      setPendingPhone(normalized);
      setShowOtp(true);
    }
  }

  const alreadyVerified = customer?.phoneVerified ?? false;

  return (
    <AppShell step="informations" backHref="/panier">
      <div className="container max-w-xl py-5 pb-28">
        <h1 className="mb-1 font-display text-xl font-bold">Vos coordonnées</h1>
        <p className="mb-5 text-sm text-muted-foreground">
          Nous vérifions votre numéro par SMS (simulé) pour sécuriser la commande.
        </p>

        <Card>
          <CardContent className="pt-5">
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="firstName">Prénom</Label>
                  <Input
                    id="firstName"
                    autoComplete="given-name"
                    aria-invalid={!!errors.firstName}
                    aria-describedby={errors.firstName ? 'firstName-error' : undefined}
                    className="mt-1.5"
                    {...register('firstName')}
                  />
                  <FieldError id="firstName-error">{errors.firstName?.message}</FieldError>
                </div>
                <div>
                  <Label htmlFor="lastName">Nom</Label>
                  <Input
                    id="lastName"
                    autoComplete="family-name"
                    aria-invalid={!!errors.lastName}
                    aria-describedby={errors.lastName ? 'lastName-error' : undefined}
                    className="mt-1.5"
                    {...register('lastName')}
                  />
                  <FieldError id="lastName-error">{errors.lastName?.message}</FieldError>
                </div>
              </div>

              <div>
                <Label htmlFor="email">Adresse e-mail</Label>
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  className="mt-1.5"
                  {...register('email')}
                />
                <FieldError id="email-error">{errors.email?.message}</FieldError>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="phone">Téléphone mobile</Label>
                  {alreadyVerified && (
                    <Badge variant="success" className="gap-1">
                      <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                      Numéro vérifié
                    </Badge>
                  )}
                </div>
                <Input
                  id="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="06 12 34 56 78"
                  aria-invalid={!!errors.phone}
                  aria-describedby={errors.phone ? 'phone-error' : 'phone-help'}
                  className="mt-1.5"
                  {...register('phone')}
                />
                {errors.phone ? (
                  <FieldError id="phone-error">{errors.phone.message}</FieldError>
                ) : (
                  <p id="phone-help" className="mt-1.5 text-xs text-muted-foreground">
                    Formats acceptés : 06 12 34 56 78, 0612345678, +33 6 12 34 56 78.
                  </p>
                )}
              </div>

              <Button type="submit" size="lg" className="mt-1 w-full">
                {alreadyVerified ? 'Continuer' : 'Vérifier mon numéro'}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>

      <OtpModal
        open={showOtp}
        phone={pendingPhone}
        onClose={() => setShowOtp(false)}
        onVerified={() => {
          markPhoneVerified();
          setShowOtp(false);
          router.push('/recapitulatif');
        }}
        onEditNumber={() => {
          setShowOtp(false);
          setFocus('phone');
        }}
      />
    </AppShell>
  );
}
