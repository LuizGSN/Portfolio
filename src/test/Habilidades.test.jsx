import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Habilidades from '../componentes/Habilidades/Habilidades';
import { ThemeProvider } from 'styled-components';
import { temaEscuro } from '../assets/estilos/Tema';

describe('Habilidades', () => {
  it('changes the active skills tab', () => {
    render(
      <ThemeProvider theme={temaEscuro}>
        <Habilidades />
      </ThemeProvider>,
    );

    const hardTab = screen.getByRole('tab', { name: 'Hard Skills' });
    fireEvent.click(hardTab);

    expect(hardTab).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText('JavaScript')).toBeInTheDocument();
  });
});
