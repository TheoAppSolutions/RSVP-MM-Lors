"use client";

import { useEffect } from "react";
import scripts from "../lib/legacy-scripts.json";

let runtimeStarted = false;

// The invitation was exported from a site builder. Run its scripts in their
// original order until its widgets can be replaced with native components.
export default function LegacyRuntime() {
  useEffect(() => {
    if (runtimeStarted) return;
    runtimeStarted = true;
    async function start() {
      for (const item of scripts) {
        const script = document.createElement("script");
        if (item.type) script.type = item.type;
        if (item.src) {
          await new Promise<void>((resolve) => {
            script.onload = () => resolve();
            script.onerror = () => resolve();
            script.src = item.src;
            document.body.appendChild(script);
          });
        } else if (item.code.trim()) {
          script.textContent = item.code;
          document.body.appendChild(script);
        }
      }
    }
    start();
  }, []);
  return null;
}
