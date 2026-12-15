import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState, type FormEvent } from 'react';
import { Button } from '../Button/Button';
import { Checkbox } from '../Choice/Choice';
import { Select, TextArea, TextField } from '../Field/Field';
import { Form, FormActions, FormRow, FormSection, FormSubmit } from './Form';

const meta = {
  title: 'Components/Form',
  component: Form,
  parameters: {
    docs: {
      description: {
        component:
          '`Form` stacks its fields, sections and buttons, shows an error summary at the top (focus moves to it), and while `busy` ignores a second submit and has `FormSubmit` show its busy label. `FormSection` is a titled fieldset, `FormRow` puts short fields side by side (stacked on phones), `FormActions` holds the buttons with the submit last. Errors show the library\'s way: the browser\'s own bubbles are off unless `noValidate={false}`. **Accent element:** none of its own; its fields, the submit button and the error alert carry it.',
      },
    },
  },
  decorators: [(Story) => <div style={{ maxWidth: 640 }}><Story /></div>],
} satisfies Meta<typeof Form>;

export default meta;
type Story = StoryObj<typeof meta>;

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Send it empty for the errors, then fill it in: it's "sent" after a second. */
export const SignIn: Story = {
  render: function SignInStory() {
    const [busy, setBusy] = useState(false);
    const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
    const [done, setDone] = useState(false);
    const submit = async (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const data = new FormData(e.currentTarget);
      const next = {
        email: String(data.get('email')).includes('@') ? undefined : 'Enter your email address, like you@example.com.',
        password: data.get('password') ? undefined : 'Enter your password.',
      };
      setErrors(next);
      if (next.email || next.password) return;
      setBusy(true);
      await wait(1000);
      setBusy(false);
      setDone(true);
    };
    return (
      <Form
        aria-label="Sign in"
        busy={busy}
        error={errors.email || errors.password ? true : undefined}
        onSubmit={submit}
      >
        <TextField name="email" type="email" label="Email" autoComplete="email" error={errors.email} />
        <TextField name="password" type="password" label="Password" autoComplete="current-password" error={errors.password} />
        <Checkbox name="remember" label="Keep me signed in" />
        <FormActions>
          <FormSubmit busyLabel="Signing in…">{done ? 'Signed in' : 'Sign in'}</FormSubmit>
        </FormActions>
      </Form>
    );
  },
};

export const Sections: Story = {
  render: () => (
    <Form aria-label="New supplier" onSubmit={(e) => e.preventDefault()}>
      <FormSection title="Company">
        <TextField label="Name" required autoComplete="organization" />
        <FormRow>
          <Select label="Category" defaultValue="steel">
            <option value="steel">Structural steel</option>
            <option value="fasteners">Fasteners</option>
          </Select>
          <Select label="Payment terms" defaultValue="30">
            <option value="30">Net 30</option>
            <option value="60">Net 60</option>
          </Select>
        </FormRow>
      </FormSection>
      <FormSection title="Delivery address" description="Where the trucks go. Leave it empty to use the company address.">
        <TextField label="Street" autoComplete="street-address" />
        <FormRow columns={3}>
          <TextField label="City" autoComplete="address-level2" />
          <TextField label="Province" autoComplete="address-level1" />
          <TextField label="Postcode" autoComplete="postal-code" />
        </FormRow>
        <TextArea label="Notes" rows={3} hint="Delivery days, minimums, anything the next person should know." />
      </FormSection>
      <FormActions>
        <Button variant="outline">Cancel</Button>
        <FormSubmit>Add supplier</FormSubmit>
      </FormActions>
    </Form>
  ),
};

export const WithError: Story = {
  args: {
    'aria-label': 'Book a call',
    errorTitle: 'Not booked',
    error: 'That time was just taken. Pick another one.',
    children: (
      <>
        <TextField label="Your name" defaultValue="Sam" />
        <FormActions>
          <FormSubmit>Book</FormSubmit>
        </FormActions>
      </>
    ),
  },
};

export const Busy: Story = {
  args: {
    'aria-label': 'Save',
    busy: true,
    children: (
      <>
        <TextField label="Name" defaultValue="Aperture Steel" />
        <FormActions align="between">
          <Button variant="ghost">Delete</Button>
          <Button variant="outline">Cancel</Button>
          <FormSubmit busyLabel="Saving…">Save changes</FormSubmit>
        </FormActions>
      </>
    ),
  },
};
