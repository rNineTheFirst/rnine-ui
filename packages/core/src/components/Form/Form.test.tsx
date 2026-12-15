import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState, type FormEvent } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { TextField } from '../Field/Field';
import { Form, FormActions, FormRow, FormSection, FormSubmit } from './Form';

describe('Form', () => {
  it('sends with the submit button and leaves out the browser bubbles', async () => {
    const onSubmit = vi.fn((e: FormEvent) => e.preventDefault());
    render(
      <Form aria-label="Sign in" onSubmit={onSubmit}>
        <TextField label="Email" type="email" required />
        <FormActions>
          <FormSubmit>Sign in</FormSubmit>
        </FormActions>
      </Form>,
    );
    const form = screen.getByRole('form', { name: 'Sign in' });
    expect(form).toHaveAttribute('novalidate');
    await userEvent.click(screen.getByRole('button', { name: 'Sign in' }));
    expect(onSubmit).toHaveBeenCalledOnce();
  });

  it('can keep the browser checks', () => {
    render(<Form aria-label="Search" noValidate={false} />);
    expect(screen.getByRole('form')).not.toHaveAttribute('novalidate');
  });

  it('ignores a second submit while busy and says it is sending', async () => {
    const onSubmit = vi.fn((e: FormEvent) => e.preventDefault());
    render(
      <Form aria-label="Order" busy onSubmit={onSubmit}>
        <FormSubmit busyLabel="Saving…">Save</FormSubmit>
      </Form>,
    );
    const button = screen.getByRole('button', { name: 'Saving…' });
    expect(button).toHaveAttribute('aria-disabled', 'true');
    expect(screen.getByRole('form')).toHaveAttribute('aria-busy', 'true');
    await userEvent.click(button);
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('shows the error at the top and moves focus to it', async () => {
    function Demo() {
      const [error, setError] = useState<string | null>(null);
      return (
        <Form aria-label="Book" errorTitle="Not booked" error={error} onSubmit={(e) => { e.preventDefault(); setError('That time was just taken.'); }}>
          <TextField label="Name" />
          <FormSubmit>Book</FormSubmit>
        </Form>
      );
    }
    render(<Demo />);
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Book' }));
    const alert = screen.getByRole('alert');
    expect(alert).toHaveTextContent('Not booked');
    expect(alert).toHaveTextContent('That time was just taken.');
    expect(alert.parentElement).toHaveFocus();
  });

  it('shows only the title for error={true}, and leaves focus alone for an error there from the start', () => {
    render(
      <Form aria-label="Supplier" error>
        <TextField label="Name" autoFocus />
      </Form>,
    );
    expect(screen.getByRole('alert')).toHaveTextContent('Check the highlighted fields');
    expect(screen.getByLabelText('Name')).toHaveFocus();
  });
});

describe('FormSection, FormRow, FormActions', () => {
  it('groups fields under a title with a description', () => {
    render(
      <Form aria-label="Supplier">
        <FormSection title="Delivery address" description="Where the trucks go.">
          <FormRow>
            <TextField label="City" />
            <TextField label="Postcode" />
          </FormRow>
        </FormSection>
        <FormActions align="between">
          <button type="button">Delete</button>
        </FormActions>
      </Form>,
    );
    const group = screen.getByRole('group', { name: 'Delivery address' });
    expect(group).toHaveAccessibleDescription('Where the trucks go.');
    expect(group).toContainElement(screen.getByLabelText('City'));
  });

  it('disables every field in a disabled section', () => {
    render(
      <FormSection title="Billing" disabled>
        <TextField label="Card name" />
      </FormSection>,
    );
    expect(screen.getByLabelText('Card name')).toBeDisabled();
  });
});
