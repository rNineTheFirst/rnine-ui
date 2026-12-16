import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button/Button';
import { Card } from '../Card/Card';
import { TextField } from '../Field/Field';
import { FormRow } from '../Form/Form';
import { Stack } from '../Layout/Layout';
import { Text } from '../Text/Text';
import { Divider } from './Divider';

const meta = {
  title: 'Components/Divider',
  component: Divider,
  parameters: {
    docs: {
      description: {
        component:
          'A hairline between things in a stack. `horizontal` (default) runs across a column; `vertical` runs down a row and stretches to its height (inline in running text). The stack\'s gap spaces it, never margins; in a grid a horizontal divider spans every column. `strong` for a split between regions, `label` for text in the middle ("or"), `decorative` when the split is only visual. **Accent element:** none of its own; a labelled divider has the mark before its label.',
      },
    },
  },
  decorators: [(Story) => <div style={{ maxWidth: 560 }}><Story /></div>],
} satisfies Meta<typeof Divider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = { args: { orientation: 'horizontal' } };

/** Between the items of a column. */
export const InAColumn: Story = {
  render: () => (
    <Card interactive={false}>
      <Stack gap={4}>
        <Text variant="h4" as="h2">PO-1042 · Lec Steel</Text>
        <Text tone="muted">48 × HRS plate 10mm, due Friday.</Text>
        <Divider />
        <Text tone="muted">Approved by Dana at 09:12.</Text>
        <Divider />
        <Text tone="muted">Received 46 of 48: two short, credit note asked for.</Text>
      </Stack>
    </Card>
  ),
};

/** Down a row: as tall as the row, whatever its alignment. Here decorative, between toolbar groups. */
export const InARow: Story = {
  render: () => (
    <Stack direction="row" gap={3} align="center" wrap>
      <Button variant="outline" size="sm">Edit</Button>
      <Button variant="outline" size="sm">Duplicate</Button>
      <Divider orientation="vertical" decorative />
      <Button variant="outline" size="sm">Export CSV</Button>
      <Divider orientation="vertical" decorative />
      <Button variant="ghost" size="sm">Archive</Button>
    </Stack>
  ),
};

/** In running text, a vertical divider sits inline. */
export const InText: Story = {
  render: () => (
    <Text tone="muted">
      Updated 14:02 <Divider orientation="vertical" decorative style={{ marginInline: 'var(--r9-space-2)' }} /> 1,284 materials{' '}
      <Divider orientation="vertical" decorative style={{ marginInline: 'var(--r9-space-2)' }} /> 3 suppliers
    </Text>
  ),
};

/** With text in the middle. */
export const Labelled: Story = {
  render: () => (
    <Stack gap={4}>
      <Button fullWidth>Sign in with a passkey</Button>
      <Divider label="or" />
      <TextField label="Email" type="email" />
      <Divider label="Today" strong />
    </Stack>
  ),
};

/** In a grid, a horizontal divider spans every column. */
export const InAGrid: Story = {
  render: () => (
    <FormRow>
      <TextField label="City" />
      <TextField label="Postcode" />
      <Divider />
      <TextField label="Contact" />
      <TextField label="Phone" type="tel" />
    </FormRow>
  ),
};

export const Strong: Story = {
  render: () => (
    <Stack gap={4}>
      <Text>Above: the order.</Text>
      <Divider strong />
      <Text>Below: its history.</Text>
    </Stack>
  ),
};
