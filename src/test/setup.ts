import "@testing-library/jest-dom";

// Vite injects __APP_VERSION__ at build time. Provide a stub for vitest
// so modules that read it (e.g. subscriptionNavigation) don't blow up.
(globalThis as any).__APP_VERSION__ = (globalThis as any).__APP_VERSION__ ?? "test";


Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => {},
  }),
});

// framer-motion's whileInView needs a viewport observer that jsdom does not
// provide. A no-op observer keeps animations inert without hiding content.
class NoopIntersectionObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}
(globalThis as any).IntersectionObserver =
  (globalThis as any).IntersectionObserver ?? NoopIntersectionObserver;
