import { describe, expect, it, beforeEach, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ProductSheet } from './product-sheet';
import { getProductById } from '@/data/products';
import { useOrderStore } from '@/stores/order-store';

const classic = getProductById('classic-smash')!;

beforeEach(() => {
  useOrderStore.getState().resetDemo();
});

describe('ProductSheet — validation des options obligatoires', () => {
  it('bloque l’ajout si un choix obligatoire manque', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(
      <ProductSheet
        product={classic}
        open
        onClose={onClose}
        initialSelection={{ taille: ['simple'], cuisson: ['bien-cuit'], sauce: [], supplements: [] }}
      />,
    );

    await user.click(screen.getByRole('button', { name: /Ajouter/i }));

    expect(screen.getByText(/Complétez les choix obligatoires/i)).toBeInTheDocument();
    expect(useOrderStore.getState().cart).toHaveLength(0);
    expect(onClose).not.toHaveBeenCalled();
  });

  it('ajoute au panier quand tous les choix obligatoires sont faits', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<ProductSheet product={classic} open onClose={onClose} />);

    // La sélection par défaut satisfait les groupes obligatoires.
    await user.click(screen.getByRole('button', { name: /Ajouter/i }));

    expect(useOrderStore.getState().cart).toHaveLength(1);
    expect(onClose).toHaveBeenCalled();
  });
});
