import type { ComponentProps } from 'react';
import { MenuRail as CoreMenuRail } from '@rnine/core';
import { cx } from '@rnine/core/kit';
import { Glide } from '../../motion/Glide';
import styles from './MenuRail.module.scss';

/**
 * The vertical menu of numbered entries, in NineSync's calm look: plain
 * sentence-case names, a soft hover, and the current entry marked by a
 * pale bar under its name that glides to the entry you pick (260ms).
 * Accent element: that pale mark.
 */
export function MenuRail({ className, ...props }: ComponentProps<typeof CoreMenuRail>) {
  return (
    <Glide selector='[aria-current="page"] [class*="r9-MenuRail-module_label_"]' thickness={2} offset={3} className={cx(styles.rail, className)}>
      <CoreMenuRail {...props} />
    </Glide>
  );
}
