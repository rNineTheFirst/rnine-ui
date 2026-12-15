import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Select, TextArea, TextField } from './Field';

describe('TextField', () => {
  it('labels the input and links the hint', () => {
    render(<TextField label="Email" hint="Only used to reply." />);
    const input = screen.getByLabelText('Email');
    expect(input).toHaveAccessibleDescription('Only used to reply.');
    expect(input).not.toHaveAttribute('aria-invalid');
  });

  it('marks the field invalid and announces the error', () => {
    render(<TextField label="Email" hint="Hint" error="Enter an email address." />);
    const input = screen.getByLabelText('Email');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription('Enter an email address.');
    expect(screen.getByRole('alert')).toHaveTextContent('Enter an email address.');
  });

  it('can be marked invalid when the error shows on another field', () => {
    render(<TextField label="Email" aria-invalid />);
    expect(screen.getByLabelText('Email')).toHaveAttribute('aria-invalid', 'true');
  });

  it('accepts typing', async () => {
    render(<TextField label="Name" />);
    await userEvent.type(screen.getByLabelText('Name'), 'Sam');
    expect(screen.getByLabelText('Name')).toHaveValue('Sam');
  });
});

describe('TextField type="password"', () => {
  it('hides what is typed and shows it with the toggle', async () => {
    render(<TextField label="Password" type="password" />);
    const input = screen.getByLabelText('Password');
    const toggle = screen.getByRole('button', { name: 'Show password' });
    expect(input).toHaveAttribute('type', 'password');
    expect(toggle).toHaveAttribute('aria-pressed', 'false');
    expect(toggle).toHaveAttribute('aria-controls', input.id);

    await userEvent.type(input, 'hunter2');
    await userEvent.click(toggle);
    expect(input).toHaveAttribute('type', 'text');
    expect(input).toHaveValue('hunter2');
    expect(toggle).toHaveAttribute('aria-pressed', 'true');
    // The press didn't take focus away from the input
    expect(input).toHaveFocus();

    await userEvent.click(toggle);
    expect(input).toHaveAttribute('type', 'password');
  });

  it('works from the keyboard', async () => {
    render(<TextField label="Password" type="password" />);
    await userEvent.tab();
    await userEvent.tab();
    expect(screen.getByRole('button', { name: 'Show password' })).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    expect(screen.getByLabelText('Password')).toHaveAttribute('type', 'text');
  });

  it('hides it again when the form is sent', async () => {
    render(
      <form onSubmit={(e) => e.preventDefault()}>
        <TextField label="Password" type="password" />
        <button type="submit">Sign in</button>
      </form>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Show password' }));
    expect(screen.getByLabelText('Password')).toHaveAttribute('type', 'text');
    await userEvent.click(screen.getByRole('button', { name: 'Sign in' }));
    expect(screen.getByLabelText('Password')).toHaveAttribute('type', 'password');
    expect(screen.getByRole('button', { name: 'Show password' })).toHaveAttribute('aria-pressed', 'false');
  });

  it('can leave the toggle out, rename it, and passes the ref to the input', () => {
    let node: HTMLInputElement | null = null;
    const { rerender } = render(<TextField label="PIN" type="password" reveal={false} ref={(n) => { node = n; }} />);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
    expect(node).toBe(screen.getByLabelText('PIN'));

    rerender(<TextField label="PIN" type="password" revealLabel="Show PIN" />);
    expect(screen.getByRole('button', { name: 'Show PIN' })).toBeInTheDocument();
  });

  it('disables the toggle with the field', () => {
    render(<TextField label="Password" type="password" disabled />);
    expect(screen.getByRole('button', { name: 'Show password' })).toBeDisabled();
  });

  it('marks the input invalid inside the box', () => {
    render(<TextField label="Password" type="password" error="Wrong password." />);
    expect(screen.getByLabelText('Password')).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByLabelText('Password')).toHaveAccessibleDescription('Wrong password.');
  });
});

describe('TextArea and Select', () => {
  it('label their controls', () => {
    render(
      <>
        <TextArea label="Message" />
        <Select label="Topic">
          <option>Work</option>
          <option>Hello</option>
        </Select>
      </>,
    );
    expect(screen.getByLabelText('Message').tagName).toBe('TEXTAREA');
    expect(screen.getByLabelText('Topic').tagName).toBe('SELECT');
  });
});
