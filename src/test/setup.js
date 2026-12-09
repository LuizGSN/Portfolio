import '@testing-library/jest-dom/vitest';

class IntersectionObserverMock {
  observe() {}
  disconnect() {}
  unobserve() {}
}

globalThis.IntersectionObserver = IntersectionObserverMock;
