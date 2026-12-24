import "@astryxdesign/core/reset.css";
import "@astryxdesign/core/astryx.css";
import { StrictMode, useCallback, useState } from "react";
import { createRoot } from "react-dom/client";
import { Theme, defineTheme } from "@astryxdesign/core/theme";
import { App, ThemeContext, type PosThemeSlug, type ColorMode } from "./App";
import { themes, defaultThemeSlug, type ThemeSlug } from "./astryx-themes";

// Theme: @astryxdesign/theme-stone (default) + @astryxdesign/theme-y2k (b-07 D5).
// This Astryx version has no `density` prop on <Theme>; theme-stone itself ships
// the comfortable density preset (spacing base + element size tokens), which
// is the density="comfortable" equivalent required by b-03 D1.
// Decision D2: >=44px tap targets via theme tokens. Extended here (not in the
// generated astryx-themes.ts, whose exact module shape astryx doctor checks)
// from the generated themes: md/lg element heights become 2.8rem, so
// quantity steppers, held-bill tabs, payment-mode selectors, and the sticky
// checkout CTA meet the >=44px rule through size="lg" controls.
const posThemeStone = defineTheme({
  name: "hal-khata-pos-stone",
  extends: themes[defaultThemeSlug],
  tokens: {
    "--size-element-md": "2.8rem",
    "--size-element-lg": "2.8rem",
  },
});

const posThemeY2k = defineTheme({
  name: "hal-khata-pos-y2k",
  extends: themes["y2k" as ThemeSlug],
  tokens: {
    "--size-element-md": "2.8rem",
    "--size-element-lg": "2.8rem",
  },
});

// b-07 D5/§4.4: persisted theme in localStorage['hk-theme']; default Stone,
// fail closed to Stone when storage is unavailable or the value is invalid.
function initThemeSlug(): PosThemeSlug {
  try {
    const saved = localStorage.getItem("hk-theme");
    return saved === "y2k" ? "y2k" : "stone";
  } catch {
    return "stone";
  }
}

// b-08 #8: persisted color mode in localStorage['hk-color-mode']; default Light,
// fail closed to Light when storage is unavailable or the value is invalid.
function initColorMode(): ColorMode {
  try {
    const saved = localStorage.getItem("hk-color-mode");
    return saved === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

function ThemedApp() {
  const [currentTheme, setCurrentTheme] = useState<PosThemeSlug>(() => initThemeSlug());
  const [colorMode, setColorMode] = useState<ColorMode>(() => initColorMode());
  const toggleTheme = useCallback(() => {
    setCurrentTheme((prev) => {
      const next: PosThemeSlug = prev === "stone" ? "y2k" : "stone";
      try {
        localStorage.setItem("hk-theme", next);
      } catch {
        /* in-memory fallback only (spec assumption §4.4) */
      }
      return next;
    });
  }, []);
  const toggleColorMode = useCallback(() => {
    setColorMode((prev) => {
      const next: ColorMode = prev === "light" ? "dark" : "light";
      try {
        localStorage.setItem("hk-color-mode", next);
      } catch {
        /* in-memory fallback only (spec assumption §4.4) */
      }
      return next;
    });
  }, []);
  return (
    <ThemeContext.Provider value={{ currentTheme, toggleTheme, colorMode, toggleColorMode }}>
      <Theme theme={currentTheme === "y2k" ? posThemeY2k : posThemeStone} mode={colorMode}>
        <App />
      </Theme>
    </ThemeContext.Provider>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemedApp />
  </StrictMode>
);
