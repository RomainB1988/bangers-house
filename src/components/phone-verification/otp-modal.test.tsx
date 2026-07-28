import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { OtpModal } from './otp-modal';

function setup() {
  const onVerified = vi.fn();
  const onClose = vi.fn();
  const onEditNumber = vi.fn();
  render(
    <OtpModal
      open
      phone="+33612345678"
      onClose={onClose}
      onVerified={onVerified}
      onEditNumber={onEditNumber}
    />,
  );
  return { onVerified, onClose, onEditNumber };
}

describe('OtpModal', () => {
  it('affiche le numéro masqué', () => {
    setup();
    expect(screen.getByText(/06 •• •• 56 78/)).toBeInTheDocument();
  });

  // Saisie via le premier champ : le composant OTP répartit les chiffres (comme un collage).
  function enterCode(code: string) {
    const inputs = screen.getAllByRole('textbox');
    fireEvent.change(inputs[0]!, { target: { value: code } });
  }

  it('refuse un code incorrect puis accepte le code correct', async () => {
    const user = userEvent.setup();
    const { onVerified } = setup();

    // Code incorrect
    enterCode('000000');
    await user.click(screen.getByRole('button', { name: /Vérifier le code/i }));
    expect(screen.getByRole('alert')).toHaveTextContent(/Code incorrect/i);
    expect(onVerified).not.toHaveBeenCalled();

    // Correction avec le bon code
    enterCode('123456');
    await user.click(screen.getByRole('button', { name: /Vérifier le code/i }));

    await vi.waitFor(() => expect(onVerified).toHaveBeenCalled());
  });
});
