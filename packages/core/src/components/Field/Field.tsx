import {
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
  useState,
  type InputHTMLAttributes,
  type ReactNode,
  type Ref,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { cx } from '../../utils/cx';
import { FieldFrame, type FieldOwnProps } from './FieldFrame';
import styles from './Field.module.scss';

export type TextFieldProps = FieldOwnProps &
  Omit<InputHTMLAttributes<HTMLInputElement>, 'className'> & {
    ref?: Ref<HTMLInputElement>;
    /**
     * With `type="password"`: a button in the field that shows and hides
     * what's typed. Default true; false leaves a plain password input.
     */
    reveal?: boolean;
    /** Name of the show/hide button (it's a toggle: pressed while shown). Default "Show password". */
    revealLabel?: string;
  };

/**
 * Single-line text input with label, hint and error. With
 * `type="password"` it hides what's typed and has a show/hide button in the
 * field (`reveal={false}` leaves it out); it hides again when its form is
 * sent, so browsers don't keep the password as plain text. Accent element:
 * the mark before the label, the caret and the focus edge.
 */
export function TextField({
  label,
  hint,
  error,
  hideLabel,
  className,
  id,
  required,
  ref,
  reveal = true,
  revealLabel = 'Show password',
  ...input
}: TextFieldProps) {
  const auto = useId();
  const fieldId = id ?? auto;
  const [shown, setShown] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => inputRef.current as HTMLInputElement, []);
  const password = input.type === 'password' && reveal;

  // Hidden again before the form is sent: browsers keep text fields' values
  // in their autofill history, but not passwords
  useEffect(() => {
    const form = inputRef.current?.form;
    if (!shown || !form) return;
    const hide = () => {
      if (inputRef.current) inputRef.current.type = 'password';
      setShown(false);
    };
    form.addEventListener('submit', hide);
    return () => form.removeEventListener('submit', hide);
  }, [shown]);

  return (
    <FieldFrame id={fieldId} label={label} hint={hint} error={error} hideLabel={hideLabel} required={required} className={className}>
      {(describedBy) => {
        const control = (
          <input
            {...input}
            type={password && shown ? 'text' : input.type}
            ref={inputRef}
            id={fieldId}
            required={required}
            aria-invalid={error ? true : input['aria-invalid']}
            aria-describedby={describedBy}
            className={password ? cx(styles.inner, styles.password) : styles.control}
          />
        );
        if (!password) return control;
        return (
          <div
            className={cx(styles.control, styles.box)}
            onMouseDown={(e) => {
              // A press on the padding or the button keeps focus (and the caret) in the input
              if (e.target !== inputRef.current) {
                e.preventDefault();
                if (!input.disabled) inputRef.current?.focus();
              }
            }}
          >
            {control}
            <button
              type="button"
              className={styles.affixButton}
              aria-label={revealLabel}
              aria-pressed={shown}
              aria-controls={fieldId}
              disabled={input.disabled}
              onClick={() => setShown((s) => !s)}
            >
              {shown ? <EyeOff strokeWidth={1.75} aria-hidden="true" /> : <Eye strokeWidth={1.75} aria-hidden="true" />}
            </button>
          </div>
        );
      }}
    </FieldFrame>
  );
}

export type TextAreaProps = FieldOwnProps &
  Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'className'> & { ref?: Ref<HTMLTextAreaElement> };

/** Multi-line text input with label, hint and error. */
export function TextArea({ label, hint, error, hideLabel, className, id, required, rows = 4, ref, ...area }: TextAreaProps) {
  const auto = useId();
  const fieldId = id ?? auto;
  return (
    <FieldFrame id={fieldId} label={label} hint={hint} error={error} hideLabel={hideLabel} required={required} className={className}>
      {(describedBy) => (
        <textarea
          {...area}
          ref={ref}
          id={fieldId}
          rows={rows}
          required={required}
          aria-invalid={error ? true : area['aria-invalid']}
          aria-describedby={describedBy}
          className={cx(styles.control, styles.area)}
        />
      )}
    </FieldFrame>
  );
}

export type SelectProps = FieldOwnProps &
  Omit<SelectHTMLAttributes<HTMLSelectElement>, 'className'> & { ref?: Ref<HTMLSelectElement>; children: ReactNode };

/** Native select (keyboard and screen-reader friendly everywhere), styled by the library. */
export function Select({ label, hint, error, hideLabel, className, id, required, children, ref, ...select }: SelectProps) {
  const auto = useId();
  const fieldId = id ?? auto;
  return (
    <FieldFrame id={fieldId} label={label} hint={hint} error={error} hideLabel={hideLabel} required={required} className={className}>
      {(describedBy) => (
        <span className={styles.selectWrap}>
          <select
            {...select}
            ref={ref}
            id={fieldId}
            required={required}
            aria-invalid={error ? true : select['aria-invalid']}
            aria-describedby={describedBy}
            className={cx(styles.control, styles.select)}
          >
            {children}
          </select>
        </span>
      )}
    </FieldFrame>
  );
}
