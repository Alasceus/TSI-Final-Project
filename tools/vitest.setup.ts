// jsdom (the simulated browser) has no ResizeObserver, but Vuetify's text boxes need one.
globalThis.ResizeObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
};
