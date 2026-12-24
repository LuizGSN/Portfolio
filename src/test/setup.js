import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

// Sem globals do Vitest, a limpeza automática do Testing Library não
// roda: sem isto, cada render acumula no DOM e os testes seguintes
// encontram elementos duplicados.
afterEach(() => {
  cleanup();
});

class IntersectionObserverMock {
  observe() {}
  disconnect() {}
  unobserve() {}
}

globalThis.IntersectionObserver = IntersectionObserverMock;

// GSAP (ScrollTrigger) lê matchMedia já no registro do plugin, antes dos
// mocks de cada teste: o jsdom não implementa, então entra aqui.
window.matchMedia =
  window.matchMedia ||
  ((query) => ({
    matches: false,
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
  }));

// Lenis observa o tamanho da página; jsdom não tem ResizeObserver.
globalThis.ResizeObserver =
  globalThis.ResizeObserver ||
  class {
    observe() {}
    disconnect() {}
    unobserve() {}
  };
