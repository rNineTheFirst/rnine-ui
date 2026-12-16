import type { HTMLAttributes, MouseEventHandler, ReactNode, Ref } from 'react';
import { Check, Info, Megaphone, OctagonAlert, TriangleAlert, X } from 'lucide-react';
import { cx } from '../../utils/cx';
import styles from './Banner.module.scss';

export type BannerTone = 'info' | 'success' | 'warning' | 'danger' | 'accent';

export type BannerAction = {
  label: ReactNode;
  /** A link; leave it out for a button (with onClick). */
  href?: string;
  onClick?: MouseEventHandler<HTMLElement>;
};

export type BannerProps = Omit<HTMLAttributes<HTMLDivElement>, 'title'> & {
  ref?: Ref<HTMLDivElement>;
  /** info, success, warning, danger: a notice. accent: an announcement, on the accent color. Default info. */
  tone?: BannerTone;
  /** A short lead-in before the message ("Staging", "Maintenance tonight"). */
  title?: ReactNode;
  /** The message: one or two sentences. */
  children?: ReactNode;
  /** One link or button after the message. */
  action?: BannerAction;
  /** Shows a close button. Remembering that it was closed is the app's job. */
  onDismiss?: () => void;
  /** Name of the close button. Default "Dismiss". */
  dismissLabel?: string;
  /** Holds the content to the page column (the container) while the background spans the parent. */
  contained?: boolean;
  /** Stays at the top of the scrolling parent. */
  sticky?: boolean;
};

const ICONS = { info: Info, success: Check, warning: TriangleAlert, danger: OctagonAlert, accent: Megaphone };

/**
 * A notice across the whole width of its parent: above a page, an app or a
 * section ("Staging: orders here are test data", "Maintenance tonight 02:00").
 * Status tones come with an icon, never color alone; `accent` is for
 * announcements. The library picks how a tone shows (shape.banner-bar): a
 * tinted strip, or a plain one with a tone bar at the start (NineOS).
 * Accent element: the mark after the title and the action link (the fill
 * itself for `accent`). Danger banners interrupt screen readers; the rest
 * are polite.
 */
export function Banner({
  tone = 'info',
  title,
  children,
  action,
  onDismiss,
  dismissLabel = 'Dismiss',
  contained,
  sticky,
  className,
  ref,
  ...rest
}: BannerProps) {
  const Icon = ICONS[tone];
  const actionContent = (
    <>
      <span>{action?.label}</span>
      <span className={styles.arrow} aria-hidden="true">→</span>
    </>
  );
  return (
    <div
      {...rest}
      ref={ref}
      role={tone === 'danger' ? 'alert' : 'status'}
      className={cx(styles.banner, styles[tone], contained && styles.contained, sticky && styles.sticky, className)}
    >
      <div className={styles.inner}>
        <Icon className={styles.icon} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />
        <p className={styles.body}>
          {title != null && <strong className={styles.title}>{title}</strong>}
          {children != null && <span className={styles.message}>{children}</span>}
          {action &&
            (action.href != null ? (
              <a className={styles.action} href={action.href} onClick={action.onClick}>
                {actionContent}
              </a>
            ) : (
              <button type="button" className={styles.action} onClick={action.onClick}>
                {actionContent}
              </button>
            ))}
        </p>
        {onDismiss && (
          <button type="button" className={styles.dismiss} onClick={onDismiss} aria-label={dismissLabel}>
            <X strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
