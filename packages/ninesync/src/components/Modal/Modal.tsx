import { Modal as CoreModal, type ModalProps } from '@rnine/core';
import { TextReveal } from '../../motion/TextReveal';

/**
 * A modal dialog on the native <dialog> element (core's Modal, with the same
 * props). In NineSync it rises in on a soft shadow (src/look.scss), and each
 * time it opens a text title rises in and its pale mark draws under the last
 * word. Accent element: the pale mark under the title.
 */
export function Modal({ title, ...props }: ModalProps) {
  return <CoreModal {...props} title={typeof title === 'string' ? <TextReveal text={title} trigger="mount" /> : title} />;
}
