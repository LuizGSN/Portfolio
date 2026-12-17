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
