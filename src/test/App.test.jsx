import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import App from '../App';

beforeEach(() => {
  localStorage.clear();
  window.matchMedia = () => ({
    matches: false,
    addEventListener: () => {},
    removeEventListener: () => {},
  });
  window.scrollTo = () => {};
});

describe('Portfolio App', () => {
  it('renders the main heading and theme toggle', () => {
    render(<App />);

    expect(screen.getByRole('heading', { level: 1, name: /Luiz Gonzaga/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Abrir menu' }));
    expect(screen.getAllByRole('button', { name: 'Ativar modo claro' }).length).toBeGreaterThan(0);
  });

  it('switches theme and persists the preference', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: 'Abrir menu' }));
    fireEvent.click(screen.getAllByRole('button', { name: 'Ativar modo claro' })[0]);

    expect(localStorage.getItem('theme')).toBe('light');
    expect(screen.getAllByRole('button', { name: 'Ativar modo escuro' }).length).toBeGreaterThan(0);
  });
});
