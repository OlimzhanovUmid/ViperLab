import { t } from '../lib/i18n';
/**
 * Знак ViperLab: гадюка, свернувшаяся в букву V.
 * Рисуется текущим цветом, поэтому работает в обеих темах.
 */
export function LogoMark({ size = 32, title = false }: { size?: number; title?: boolean }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
    >
      {title ? <title>ViperLab</title> : null}
      <path
        d="M15.5 14.5 32 49 48.5 14.5"
        fill="none"
        stroke="var(--logo-body, #5cb896)"
        strokeWidth="18"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M23 18 32 36.5 42.5 16.5"
        fill="none"
        stroke="var(--logo-dark, #1f5c47)"
        strokeWidth="9.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M28 25.5 32 33.5 36 25.5"
        fill="none"
        stroke="var(--logo-belly, #fbf8f1)"
        strokeWidth="3.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <ellipse
        cx="48.6"
        cy="11.6"
        rx="9"
        ry="6.1"
        transform="rotate(-11 48.6 11.6)"
        fill="var(--logo-body, #5cb896)"
      />
      <circle cx="52.4" cy="10.4" r="1.75" fill="var(--logo-dark, #1f5c47)" />
    </svg>
  );
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="logo">
      <LogoMark size={compact ? 30 : 34} title={false} />
      {!compact ? (
        <span className="logo__word">
          Viper<span className="logo__word-accent">Lab</span>
        </span>
      ) : null}
      <span className="sr-only">{t("ViperLab — на главную")}</span>
    </span>
  );
}
