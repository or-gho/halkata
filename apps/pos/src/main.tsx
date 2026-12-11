import "@astryxdesign/core/reset.css";
import "@astryxdesign/core/astryx.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Theme, defineTheme } from "@astryxdesign/core/theme";
import { App } from "./App";
import { themes, defaultThemeSlug } from "./astryx-themes";

// Decision D2: >=44px tap targets via theme tokens. Extended here (not in the
// generated astryx-themes.ts, whose exact module shape astryx doctor checks)
// from the generated neutral theme: md/lg element heights become 2.8rem, so
// quantity steppers, held-bill tabs, payment-mode selectors, and the sticky
// checkout CTA meet the >=44px rule through size="lg" controls.
const posTheme = defineTheme({
  name: "hal-khata-pos",
  extends: themes[defaultThemeSlug],
  tokens: {
    "--size-element-md": "2.8rem",
    "--size-element-lg": "2.8rem",
  },
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Theme theme={posTheme}>
      <App />
    </Theme>
  </StrictMode>
);
