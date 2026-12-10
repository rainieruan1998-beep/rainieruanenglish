import React from "react";
import { createRoot } from "react-dom/client";
import App, { Tree } from "./App.jsx";
let root = null;
const thumbs = new Map();
window.WishTreeEmbed = {
  mount(el, opts) { if (root) root.unmount(); root = createRoot(el); root.render(<App embedded {...opts} />); },
  unmount() { if (root) { root.unmount(); root = null; } },
  thumb(el, g, wishes, night) {
    for (const [k, r] of thumbs) if (!k.isConnected) { r.unmount(); thumbs.delete(k); }
    let r = thumbs.get(el); if (!r) { r = createRoot(el); thumbs.set(el, r); }
    r.render(<Tree g={g} night={!!night} wishes={wishes || []} thumb fairy={null} />);
  },
};
