// Minimal stub of ComfyUI's scripts/app.js for the Vitest harness.
// Picker-module tests import `app` without a real frontend.
export const app = {
  // Recorded so a suite can drive the registered hooks.
  extensions: [],
  registerExtension(ext) {
    this.extensions.push(ext);
  },
  graph: { _nodes: [] },
};
