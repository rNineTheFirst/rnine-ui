import {
  useEffect,
  useId,
  useRef,
  type FieldsetHTMLAttributes,
  type FormHTMLAttributes,
  type HTMLAttributes,
  type ReactNode,
  type Ref,
} from 'react';
import { cx } from '../../utils/cx';
import { Alert } from '../Alert/Alert';
import { Button, type ButtonAsButton } from '../Button/Button';
import { FormContext, useFormBusy } from './formContext';
import styles from './Form.module.scss';

export type FormProps = Omit<FormHTMLAttributes<HTMLFormElement>, 'className'> & {
  className?: string;
  ref?: Ref<HTMLFormElement>;
  /**
   * Why it wasn't sent, as a danger alert at the top of the form; focus moves
   * to it when it appears after a submit (it scrolls into view on a long form). `true`
   * shows only the title, when each field shows its own error.
   */
  error?: ReactNode;
  /** The alert's title. Default "Check the highlighted fields". */
  errorTitle?: ReactNode;
  /**
   * Being sent: the form is aria-busy, a second submit is ignored, and
   * `FormSubmit` shows its busy label.
   */
  busy?: boolean;
  /**
   * Leave the browser's own checks and bubbles out, so errors show the
   * library's way (each field's `error`, the form's `error`). Default true.
   */
  noValidate?: boolean;
  children?: ReactNode;
};

/**
 * A form: its fields, sections and buttons stacked with the library's
 * spacing, an error summary at the top, and the sending state. Build it
 * from `FormSection`, `FormRow`, `FormActions` and `FormSubmit` with the
 * field components inside. Accent element: none of its own (its fields'
 * marks, the submit button and the error alert carry it).
 */
export function Form({
  error,
  errorTitle = 'Check the highlighted fields',
  busy = false,
  noValidate = true,
  onSubmit,
  className,
  children,
  ref,
  ...form
}: FormProps) {
  const summaryRef = useRef<HTMLDivElement>(null);
  const mounted = useRef(false);
  const hasError = error != null && error !== false && error !== '';

  // An error that comes after a submit takes focus: read out, and in view on
  // a long form. One there from the start leaves focus where the page put it.
  useEffect(() => {
    if (mounted.current && hasError) summaryRef.current?.focus();
    mounted.current = true;
  }, [hasError, error]);

  const submit: NonNullable<FormProps['onSubmit']> = (e) => {
    if (busy) {
      e.preventDefault();
      return;
    }
    onSubmit?.(e);
  };

  return (
    <FormContext value={{ busy }}>
      <form
        {...form}
        ref={ref}
        noValidate={noValidate}
        aria-busy={busy || undefined}
        onSubmit={submit}
        className={cx(styles.form, className)}
      >
        {hasError && (
          <div ref={summaryRef} tabIndex={-1} className={styles.summary}>
            <Alert tone="danger" title={errorTitle}>
              {error === true ? undefined : error}
            </Alert>
          </div>
        )}
        {children}
      </form>
    </FormContext>
  );
}

export type FormSectionProps = Omit<FieldsetHTMLAttributes<HTMLFieldSetElement>, 'className' | 'title'> & {
  className?: string;
  ref?: Ref<HTMLFieldSetElement>;
  /** The group's name, read before each field in it ("Delivery address"). */
  title?: ReactNode;
  /** A line under the title. */
  description?: ReactNode;
  children?: ReactNode;
};

/**
 * Fields that belong together (an address, a contact), as a fieldset with a
 * title. `disabled` disables every field in it. Accent element: none of its
 * own.
 */
export function FormSection({ title, description, className, children, ref, ...fieldset }: FormSectionProps) {
  const descriptionId = useId();
  return (
    <fieldset
      {...fieldset}
      ref={ref}
      aria-describedby={description ? descriptionId : fieldset['aria-describedby']}
      className={cx(styles.section, className)}
    >
      {title != null && <legend className={styles.title}>{title}</legend>}
      {description != null && (
        <p id={descriptionId} className={styles.description}>
          {description}
        </p>
      )}
      {children}
    </fieldset>
  );
}

export type FormRowProps = HTMLAttributes<HTMLDivElement> & {
  ref?: Ref<HTMLDivElement>;
  /** Fields side by side: 2 from small screens up, 3 from medium. Default 2. */
  columns?: 2 | 3;
};

/** Short fields side by side (city and postcode); stacked on phones. */
export function FormRow({ columns = 2, className, ref, ...div }: FormRowProps) {
  return <div {...div} ref={ref} className={cx(styles.row, columns === 3 && styles.three, className)} />;
}

export type FormActionsProps = HTMLAttributes<HTMLDivElement> & {
  ref?: Ref<HTMLDivElement>;
  /** end: at the right (default). start: at the left. between: the first at the left, the rest at the right. */
  align?: 'start' | 'end' | 'between';
};

/** The form's buttons: Cancel, then the submit button last. */
export function FormActions({ align = 'end', className, ref, ...div }: FormActionsProps) {
  return <div {...div} ref={ref} className={cx(styles.actions, styles[align], className)} />;
}

export type FormSubmitProps = Omit<ButtonAsButton, 'type'> & {
  /** Shown while the form is busy. Default "Sending…". */
  busyLabel?: ReactNode;
};

/**
 * The form's submit button (primary by default). While its `Form` is busy
 * it shows `busyLabel` and is marked disabled, but keeps focus so a
 * keyboard user isn't dropped. Accent element: the button's own.
 */
export function FormSubmit({ busyLabel = 'Sending…', children, ...button }: FormSubmitProps) {
  const busy = useFormBusy();
  return (
    <Button {...button} type="submit" aria-disabled={busy || button['aria-disabled']}>
      {busy ? busyLabel : children}
    </Button>
  );
}
