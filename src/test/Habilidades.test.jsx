import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import Habilidades from '../componentes/Habilidades/Habilidades';
import { ThemeProvider } from 'styled-components';
import { temaEscuro } from '../assets/estilos/Tema';
import { IdiomaProvider } from '../idioma/Idioma';

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem('idioma', 'pt');
});

describe('Habilidades', () => {
  it('gira o coverflow para a próxima janela', () => {
    render(
      <ThemeProvider theme={temaEscuro}>
        <IdiomaProvider>
          <Habilidades />
        </IdiomaProvider>
      </ThemeProvider>,
    );

    expect(screen.getByText('JavaScript')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Próxima janela' }));
    expect(screen.getByRole('button', { name: 'Ir para a janela 2' })).toHaveAttribute(
      'aria-current',
      'true',
    );
  });

  it('mostra os textos em inglês quando o idioma salvo é en', () => {
    localStorage.setItem('idioma', 'en');
    render(
      <ThemeProvider theme={temaEscuro}>
        <IdiomaProvider>
          <Habilidades />
        </IdiomaProvider>
      </ThemeProvider>,
    );

    expect(screen.getByRole('heading', { name: /My Skills/i })).toBeInTheDocument();
    expect(screen.getByText('Remote Access')).toBeInTheDocument();
  });
});
