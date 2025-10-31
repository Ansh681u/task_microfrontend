import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";

export function mount(element?: HTMLElement | null) {
  const el = element ?? document.getElementById("root");
  if (!el) return;
  const root = createRoot(el);
  root.render(<App />);
  return () => root.unmount();
}

// Auto-mount only when running standalone on port 3002 (dev)
if (typeof window !== "undefined" && window.location && window.location.port === "3002") {
  mount();
}