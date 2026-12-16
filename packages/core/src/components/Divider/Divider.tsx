import type { HTMLAttributes, ReactNode, Ref } from 'react';
import { cx } from '../../utils/cx';
import styles from './Divider.module.scss';

export type DividerProps = Omit<HTMLAttributes<HTMLElement>, 'children'> & {
  ref?: Ref<HTMLElement>;
  /** horizontal (default): a line across a column. vertical: a line down a row, as tall as the row. */
  orientation?: 'horizontal' | 'vertical';
  /** The stronger line color, for a divider that splits regions rather than items. */
  strong?: boolean;
  /** Horizontal only: text in the middle of the line ("or", "Today"). It is read as text. */
  label?: ReactNode;
  /** Hidden from screen readers, where the split is only visual (between toolbar buttons). */
  decorative?: boolean;
};

/**
 * A hairline between things in a stack: horizontal across a column,
 * vertical down a row (it stretches to the row's height; inline in running
 * text). Spaced by the stack's gap, never margins; in a grid a horizontal
 * one spans every column. Accent element: none of its own; a labelled
 * divider has the mark before its label.
 */
export function Divider({ orientation = 'horizontal', strong, label, decorative, className, ref, ...rest }: DividerProps) {
  const vertical = orientation === 'vertical';
  const classes = cx(styles.divider, vertical ? styles.vertical : styles.horizontal, strong && styles.strong, className);

  if (label != null && !vertical) {
    return (
      <div {...rest} ref={ref as Ref<HTMLDivElement>} className={cx(classes, styles.labelled)} aria-hidden={decorative || undefined}>
        <span className={styles.line} aria-hidden="true" />
        <span className={styles.label}>{label}</span>
        <span className={styles.line} aria-hidden="true" />
      </div>
    );
  }

  if (vertical) {
    return (
      <div
        {...rest}
        ref={ref as Ref<HTMLDivElement>}
        role={decorative ? undefined : 'separator'}
        aria-orientation={decorative ? undefined : 'vertical'}
        aria-hidden={decorative || undefined}
        className={classes}
      />
    );
  }
  return <hr {...rest} ref={ref as Ref<HTMLHRElement>} aria-hidden={decorative || undefined} className={classes} />;
}
