import type { CSSProperties, MouseEvent, ReactNode } from 'react';
import {
  GITHUB_RELEASES_URL,
  PLANS,
  ROUTES,
  SUPPORT_EMAIL,
  WHATSAPP_URL,
} from './config';
import { COPY } from './i18n';

export type RoutePath = (typeof ROUTES)[keyof typeof ROUTES];

interface NavigationProps {
  onNavigate: (path: string) => void;
}

interface LegalSection {
  readonly heading: string;
  readonly body: string;
}

const pageStyle: CSSProperties = {
  boxSizing: 'border-box',
  inlineSize: '100%',
  maxInlineSize: '64rem',
  marginInline: 'auto',
  paddingInline: 'var(--spacing-4)',
  paddingBlock: 'var(--spacing-8)',
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--spacing-8)',
  color: 'var(--color-text-primary)',
  fontFamily: 'var(--font-family-body)',
  fontSize: 'var(--text-body-size)',
  lineHeight: 1.6,
  overflowWrap: 'anywhere',
};

const stackStyle: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--spacing-3)',
};

const rowStyle: CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: 'var(--spacing-3)',
};

const gridStyle: CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 16rem), 1fr))',
  gap: 'var(--spacing-4)',
};

const cardStyle: CSSProperties = {
  ...stackStyle,
  padding: 'var(--spacing-6)',
  background: 'var(--color-background-card)',
  border: 'thin solid var(--color-border)',
  borderRadius: 'var(--radius-container)',
};

const featuredCardStyle: CSSProperties = {
  ...cardStyle,
  border: 'medium solid var(--color-accent)',
};

const titleStyle: CSSProperties = {
  margin: 0,
  fontFamily: 'var(--font-family-heading)',
  fontSize: 'var(--text-display-3-size)',
  lineHeight: 1.2,
};

const headingStyle: CSSProperties = {
  margin: 0,
  fontFamily: 'var(--font-family-heading)',
  fontSize: 'var(--text-heading-2-size)',
  lineHeight: 1.3,
};

const textStyle: CSSProperties = { margin: 0 };

const mutedStyle: CSSProperties = {
  margin: 0,
  color: 'var(--color-text-secondary)',
};

const linkStyle: CSSProperties = {
  color: 'var(--color-text-accent)',
  textDecoration: 'underline',
  textUnderlineOffset: '0.18em',
};

const buttonStyle: CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  minBlockSize: '2.75rem',
  paddingInline: 'var(--spacing-5)',
  borderRadius: 'var(--radius-element)',
  border: 'thin solid var(--color-accent)',
  background: 'var(--color-accent)',
  color: 'var(--color-on-accent)',
  fontWeight: 'var(--font-weight-semibold)',
  textDecoration: 'none',
};

const secondaryButtonStyle: CSSProperties = {
  ...buttonStyle,
  border: 'thin solid var(--color-border-emphasized)',
  background: 'transparent',
  color: 'var(--color-text-primary)',
};

const badgeStyle: CSSProperties = {
  alignSelf: 'flex-start',
  paddingInline: 'var(--spacing-3)',
  paddingBlock: 'var(--spacing-1)',
  lineHeight: 1.2,
  borderRadius: 'var(--radius-full)',
  background: 'var(--color-background-muted)',
  color: 'var(--color-text-primary)',
  fontSize: 'var(--text-supporting-size)',
  fontWeight: 'var(--font-weight-semibold)',
};

const listStyle: CSSProperties = {
  margin: 0,
  listStyle: 'disc',
  paddingInlineStart: 'var(--spacing-5)',
  display: 'grid',
  gap: 'var(--spacing-2)',
};

const planHeaderRowStyle: CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 'var(--spacing-2)',
};

const priceStyle: CSSProperties = {
  margin: 0,
  fontSize: 'var(--text-display-3-size)',
  fontWeight: 'var(--font-weight-bold)',
  lineHeight: 1.2,
};

const screenshotStyle: CSSProperties = {
  display: 'block',
  inlineSize: 'auto',
  blockSize: 'auto',
  maxInlineSize: '100%',
  maxBlockSize: '70vh',
  marginInline: 'auto',
  border: 'thin solid var(--color-border)',
  borderRadius: 'var(--radius-container)',
};

function InternalLink({
  href,
  onNavigate,
  children,
}: NavigationProps & { href: RoutePath; children: ReactNode }) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    // Let the browser handle new-tab and new-window clicks.
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    onNavigate(href);
  };

  return (
    <a href={href} onClick={handleClick} style={linkStyle}>
      {children}
    </a>
  );
}

function ExternalLink({
  href,
  style,
  children,
}: {
  href: string;
  style: CSSProperties;
  children: ReactNode;
}) {
  return (
    <a href={href} style={style} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

function EmailLink() {
  return (
    <a href={'mailto:' + SUPPORT_EMAIL} style={linkStyle}>
      {SUPPORT_EMAIL}
    </a>
  );
}

function DownloadButtons() {
  return (
    <>
      <ExternalLink href={GITHUB_RELEASES_URL} style={buttonStyle}>
        {COPY.download.android}
      </ExternalLink>
      <ExternalLink href={GITHUB_RELEASES_URL} style={buttonStyle}>
        {COPY.download.windows}
      </ExternalLink>
    </>
  );
}

export function HomePage({ onNavigate }: NavigationProps) {
  return (
    <main style={pageStyle}>
      <section style={stackStyle}>
        <h1 style={titleStyle}>{COPY.hero.title}</h1>
        <p style={mutedStyle}>{COPY.hero.subtitle}</p>
        <div style={rowStyle}>
          <DownloadButtons />
          <ExternalLink href={WHATSAPP_URL} style={secondaryButtonStyle}>
            {COPY.support.whatsapp}
          </ExternalLink>
        </div>
      </section>

      <picture>
        <source media="(min-width: 48rem)" srcSet="/screenshots/desktop-home.png" />
        <img src="/screenshots/mobile-home.png" alt={COPY.hero.screenshotAlt} style={screenshotStyle} />
      </picture>

      <section style={stackStyle}>
        <h2 style={headingStyle}>{COPY.features.title}</h2>
        <div style={gridStyle}>
          {COPY.features.items.map((feature) => (
            <article key={feature.title} style={cardStyle}>
              <h3 style={textStyle}>{feature.title}</h3>
              <p style={mutedStyle}>{feature.body}</p>
            </article>
          ))}
        </div>
      </section>

      <nav aria-label={COPY.nav.label} style={rowStyle}>
        <InternalLink href={ROUTES.download} onNavigate={onNavigate}>{COPY.nav.download}</InternalLink>
        <InternalLink href={ROUTES.pricing} onNavigate={onNavigate}>{COPY.nav.pricing}</InternalLink>
        <InternalLink href={ROUTES.support} onNavigate={onNavigate}>{COPY.nav.support}</InternalLink>
        <InternalLink href={ROUTES.privacy} onNavigate={onNavigate}>{COPY.nav.privacy}</InternalLink>
        <InternalLink href={ROUTES.terms} onNavigate={onNavigate}>{COPY.nav.terms}</InternalLink>
        <InternalLink href={ROUTES.refund} onNavigate={onNavigate}>{COPY.nav.refund}</InternalLink>
      </nav>
    </main>
  );
}

export function DownloadPage() {
  return (
    <main style={pageStyle}>
      <section style={stackStyle}>
        <h1 style={titleStyle}>{COPY.download.title}</h1>
        <p style={mutedStyle}>{COPY.download.intro}</p>
        <div style={rowStyle}>
          <DownloadButtons />
        </div>
      </section>

      <section style={cardStyle}>
        <h2 style={headingStyle}>{COPY.download.playStore}</h2>
        <span style={badgeStyle}>{COPY.download.comingSoon}</span>
      </section>

      <p style={textStyle}>
        {COPY.download.releaseNotesLead}{' '}
        <ExternalLink href={GITHUB_RELEASES_URL} style={linkStyle}>
          {COPY.download.releaseNotes}
        </ExternalLink>
      </p>
    </main>
  );
}

export function PricingPage() {
  return (
    <main style={pageStyle}>
      <section style={stackStyle}>
        <h1 style={titleStyle}>{COPY.pricing.title}</h1>
        <p style={mutedStyle}>{COPY.pricing.intro}</p>
      </section>

      <div style={gridStyle}>
        {[PLANS.monthly, PLANS.yearly].map((plan) => (
          <article key={plan.id} style={plan.recommended ? featuredCardStyle : cardStyle}>
            <div style={planHeaderRowStyle}>
              <h2 style={headingStyle}>{plan.label}</h2>
              {plan.recommended && <span style={badgeStyle}>{COPY.pricing.recommended}</span>}
            </div>
            <p style={priceStyle}>
              {plan.displayPrice}
              <span style={{ fontSize: 'var(--text-body-size)' }}>{plan.period}</span>
            </p>
            <p style={mutedStyle}>{COPY.pricing.validity[plan.id]}</p>
            {'savingsDisplay' in plan && <p style={textStyle}>{plan.savingsDisplay}</p>}
          </article>
        ))}
      </div>

      <section style={stackStyle}>
        <h2 style={headingStyle}>{COPY.pricing.notesTitle}</h2>
        <ul style={listStyle}>
          <li>{COPY.pricing.signIn}</li>
          <li>{COPY.pricing.relink}</li>
          <li>{COPY.pricing.deviceLimit}</li>
          <li>{COPY.pricing.checkout}</li>
        </ul>
      </section>
    </main>
  );
}

export function SupportPage() {
  return (
    <main style={pageStyle}>
      <h1 style={titleStyle}>{COPY.support.title}</h1>
      <div style={gridStyle}>
        <section style={cardStyle}>
          <h2 style={headingStyle}>{COPY.support.aiTitle}</h2>
          <span style={badgeStyle}>{COPY.download.comingSoon}</span>
          <p style={textStyle}>{COPY.support.aiPreview}</p>
          <p style={mutedStyle}>{COPY.support.aiNotice}</p>
        </section>
        <section style={cardStyle}>
          <h2 style={headingStyle}>{COPY.support.contactTitle}</h2>
          <ExternalLink href={WHATSAPP_URL} style={buttonStyle}>
            {COPY.support.whatsapp}
          </ExternalLink>
          <p style={textStyle}>
            {COPY.support.emailLead} <EmailLink />
          </p>
        </section>
      </div>
    </main>
  );
}

function LegalPage({ title, sections }: { title: string; sections: readonly LegalSection[] }) {
  return (
    <main style={pageStyle}>
      <div style={{ ...stackStyle, maxInlineSize: '45rem', gap: 'var(--spacing-8)' }}>
        <h1 style={titleStyle}>{title}</h1>
        {sections.map((section) => (
          <section key={section.heading} style={stackStyle}>
            <h2 style={headingStyle}>{section.heading}</h2>
            <p style={textStyle}>{section.body}</p>
          </section>
        ))}
        <p style={mutedStyle}>
          {COPY.legal.contactLead} <EmailLink />
        </p>
      </div>
    </main>
  );
}

export function PrivacyPage() {
  return <LegalPage title={COPY.legal.privacy.title} sections={COPY.legal.privacy.sections} />;
}

export function TermsPage() {
  return <LegalPage title={COPY.legal.terms.title} sections={COPY.legal.terms.sections} />;
}

export function RefundPage() {
  return <LegalPage title={COPY.legal.refund.title} sections={COPY.legal.refund.sections} />;
}
