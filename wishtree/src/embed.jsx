import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
let root = null;
window.WishTreeEmbed = {
  mount(el, opts) { if (root) root.unmount(); root = createRoot(el); root.render(<App embedded {...opts} />); },
  unmount() { if (root) { root.unmount(); root = null; } },
};
