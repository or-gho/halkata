import { useCallback, useEffect, useState, type CSSProperties, type MouseEvent } from "react";
import { APP_NAME, GITHUB_REPO_URL, ROUTES, SUPPORT_EMAIL } from "./config";
import { COPY } from "./i18n";
import {
  DownloadPage,
  HomePage,
  PricingPage,
  PrivacyPage,
  RefundPage,
  SupportPage,
  TermsPage,
  type RoutePath,
} from "./pages";

const KNOWN_ROUTES: readonly RoutePath[] = [
  ROUTES.home,
  ROUTES.download,
  ROUTES.pricing,
  ROUTES.support,
  ROUTES.privacy,
  ROUTES.terms,
  ROUTES.refund,
];

function normalizeRoute(pathname: string): RoutePath {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return KNOWN_ROUTES.includes(clean as RoutePath) ? (clean as RoutePath) : ROUTES.home;
}

const shellStyle: CSSProperties = {
  minBlockSize: "100dvh",
  display: "flex",
  flexDirection: "column",
  background: "var(--color-background-surface)",
  color: "var(--color-text-primary)",
  fontFamily: "var(--font-family-body)",
};

const headerStyle: CSSProperties = {
  borderBlockEnd: "thin solid var(--color-border)",
  background: "var(--color-background-card)",
};

const headerInnerStyle: CSSProperties = {
  boxSizing: "border-box",
  inlineSize: "100%",
  maxInlineSize: "64rem",
  marginInline: "auto",
  paddingInline: "var(--spacing-4)",
  paddingBlock: "var(--spacing-3)",
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "var(--spacing-3)",
};

const brandStyle: CSSProperties = {
  fontFamily: "var(--font-family-heading)",
  fontWeight: "var(--font-weight-semibold)",
  fontSize: "var(--text-heading-2-size)",
  color: "var(--color-text-primary)",
  textDecoration: "none",
};

const navStyle: CSSProperties = {
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "var(--spacing-4)",
};

const navLinkStyle: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  minBlockSize: "2.75rem",
  color: "var(--color-text-secondary)",
  textDecoration: "none",
  fontWeight: "var(--font-weight-medium)",
};

const activeNavLinkStyle: CSSProperties = {
  ...navLinkStyle,
  color: "var(--color-text-accent)",
  textDecoration: "underline",
  textUnderlineOffset: "0.25rem",
};

const mainStyle: CSSProperties = {
  flex: "1 0 auto",
};

const footerStyle: CSSProperties = {
  borderBlockStart: "thin solid var(--color-border)",
  background: "var(--color-background-card)",
};

const footerInnerStyle: CSSProperties = {
  boxSizing: "border-box",
  inlineSize: "100%",
  maxInlineSize: "64rem",
  marginInline: "auto",
  paddingInline: "var(--spacing-4)",
  paddingBlock: "var(--spacing-6)",
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "var(--spacing-3)",
  color: "var(--color-text-secondary)",
};

const footerLinkStyle: CSSProperties = {
  color: "var(--color-text-secondary)",
  textDecoration: "none",
};

function titleForRoute(route: RoutePath): string {
  switch (route) {
    case ROUTES.download:
      return `${COPY.nav.download} — ${APP_NAME}`;
    case ROUTES.pricing:
      return `${COPY.nav.pricing} — ${APP_NAME}`;
    case ROUTES.support:
      return `${COPY.nav.support} — ${APP_NAME}`;
    case ROUTES.privacy:
      return `${COPY.nav.privacy} — ${APP_NAME}`;
    case ROUTES.terms:
      return `${COPY.nav.terms} — ${APP_NAME}`;
    case ROUTES.refund:
      return `${COPY.nav.refund} — ${APP_NAME}`;
    case ROUTES.home:
    default:
      return `${APP_NAME} — Simple POS & Khata for Indian Shops`;
  }
}

export function App() {
  const [route, setRoute] = useState<RoutePath>(() => normalizeRoute(window.location.pathname));

  useEffect(() => {
    document.title = titleForRoute(route);
  }, [route]);

  useEffect(() => {
    const onPopState = () => setRoute(normalizeRoute(window.location.pathname));
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const onNavigate = useCallback((path: string) => {
    const next = normalizeRoute(path);
    if (window.location.pathname !== next) {
      window.history.pushState(null, "", next);
    }
    setRoute(next);
    window.scrollTo(0, 0);
  }, []);

  const handleLink = (path: RoutePath) => (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(path);
  };

  let content = <HomePage onNavigate={onNavigate} />;
  switch (route) {
    case ROUTES.download:
      content = <DownloadPage />;
      break;
    case ROUTES.pricing:
      content = <PricingPage />;
      break;
    case ROUTES.support:
      content = <SupportPage />;
      break;
    case ROUTES.privacy:
      content = <PrivacyPage />;
      break;
    case ROUTES.terms:
      content = <TermsPage />;
      break;
    case ROUTES.refund:
      content = <RefundPage />;
      break;
    case ROUTES.home:
    default:
      content = <HomePage onNavigate={onNavigate} />;
      break;
  }

  return (
    <div style={shellStyle}>
      <header style={headerStyle}>
        <div style={headerInnerStyle}>
          <a href={ROUTES.home} onClick={handleLink(ROUTES.home)} style={brandStyle}>
            {APP_NAME}
          </a>
          <nav aria-label="Primary navigation" style={navStyle}>
            <a
              href={ROUTES.home}
              onClick={handleLink(ROUTES.home)}
              aria-current={route === ROUTES.home ? "page" : undefined}
              style={route === ROUTES.home ? activeNavLinkStyle : navLinkStyle}
            >
              {COPY.nav.home}
            </a>
            <a
              href={ROUTES.download}
              onClick={handleLink(ROUTES.download)}
              aria-current={route === ROUTES.download ? "page" : undefined}
              style={route === ROUTES.download ? activeNavLinkStyle : navLinkStyle}
            >
              {COPY.nav.download}
            </a>
            <a
              href={ROUTES.pricing}
              onClick={handleLink(ROUTES.pricing)}
              aria-current={route === ROUTES.pricing ? "page" : undefined}
              style={route === ROUTES.pricing ? activeNavLinkStyle : navLinkStyle}
            >
              {COPY.nav.pricing}
            </a>
            <a
              href={ROUTES.support}
              onClick={handleLink(ROUTES.support)}
              aria-current={route === ROUTES.support ? "page" : undefined}
              style={route === ROUTES.support ? activeNavLinkStyle : navLinkStyle}
            >
              {COPY.nav.support}
            </a>
          </nav>
        </div>
      </header>

      <div style={mainStyle}>{content}</div>

      <footer style={footerStyle}>
        <div style={footerInnerStyle}>
          <span>
            {APP_NAME} · <a href={`mailto:${SUPPORT_EMAIL}`} style={footerLinkStyle}>{SUPPORT_EMAIL}</a>
          </span>
          <div style={navStyle}>
            <a href={ROUTES.privacy} onClick={handleLink(ROUTES.privacy)} style={footerLinkStyle}>
              {COPY.nav.privacy}
            </a>
            <a href={ROUTES.terms} onClick={handleLink(ROUTES.terms)} style={footerLinkStyle}>
              {COPY.nav.terms}
            </a>
            <a href={ROUTES.refund} onClick={handleLink(ROUTES.refund)} style={footerLinkStyle}>
              {COPY.nav.refund}
            </a>
            <a href={GITHUB_REPO_URL} target="_blank" rel="noreferrer" style={footerLinkStyle}>
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
