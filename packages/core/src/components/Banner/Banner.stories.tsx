import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button/Button';
import { Card } from '../Card/Card';
import { PageHeader } from '../PageHeader/PageHeader';
import { Text } from '../Text/Text';
import { Banner, type BannerProps } from './Banner';

const meta = {
  title: 'Components/Banner',
  component: Banner,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'A notice across the whole width of its parent: above a page, an app or a section. `info`, `success`, `warning` and `danger` are notices (each with its icon); `accent` is an announcement on the accent fill. `contained` holds the content to the page column while the background spans the parent; `sticky` keeps it at the top. The library picks how a tone shows (`shape.banner-bar`): a tinted strip, or a plain one with a tone bar at the start (NineOS). For a message inside the content, use `Alert`. **Accent element:** the mark after the title and the action link (the fill itself for `accent`).',
      },
    },
  },
  args: {
    tone: 'warning',
    title: 'Maintenance tonight',
    children: 'The site is read-only from 02:00 to 02:30 (UTC+8).',
    action: { label: 'Details', href: '#' },
  },
} satisfies Meta<typeof Banner>;

export default meta;
type Story = StoryObj<typeof meta>;

const noop = () => {};

const TONES: BannerProps[] = [
  { tone: 'info', title: 'Staging', children: 'Orders placed here are test data and never reach suppliers.', action: { label: 'Open the live app', href: '#' } },
  { tone: 'success', title: 'Back online', children: 'The import finished: 1,284 materials updated at 14:02.' },
  { tone: 'warning', title: 'Maintenance tonight', children: 'The site is read-only from 02:00 to 02:30 (UTC+8).', action: { label: 'Details', href: '#' }, onDismiss: noop },
  { tone: 'danger', title: 'Sync stopped', children: "Stock counts haven't updated since 09:41. Check the supplier feed.", action: { label: 'Retry now', onClick: noop } },
  { tone: 'accent', title: 'Booking open', children: 'Calls for January are open: 30 minutes, free.', action: { label: 'Book a call', href: '#' }, onDismiss: noop },
];

export const Playground: Story = {};

export const Tones: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 12, padding: '12px 0' }}>
      {TONES.map((t) => (
        <Banner key={String(t.tone)} {...t} />
      ))}
    </div>
  ),
};

/** Across the top of a page: the content sits on the page column (`contained`). */
export const InAPage: Story = {
  render: () => (
    <div style={{ minHeight: '100vh' }}>
      <Banner tone="warning" title="Maintenance tonight" contained action={{ label: 'Details', href: '#' }} onDismiss={noop}>
        The app is read-only from 02:00 to 02:30 (UTC+8).
      </Banner>
      <div style={{ maxWidth: 1120, margin: '0 auto', padding: '32px 16px', display: 'grid', gap: 24 }}>
        <PageHeader title="Purchase orders" description="42 open, 6 waiting on approval." actions={<Button>New order</Button>} />
        <div style={{ display: 'grid', gap: 16, gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
          {['PO-1042 · Lec Steel', 'PO-1043 · Northline Bolts', 'PO-1044 · Harbor Coatings'].map((t) => (
            <Card key={t} interactive={false}>
              <Text variant="h4" as="h2">{t}</Text>
              <Text tone="muted">Waiting on approval since Monday.</Text>
            </Card>
          ))}
        </div>
      </div>
    </div>
  ),
};

/** At 360px the message wraps under the title. */
export const Narrow: Story = {
  render: () => (
    <div style={{ width: 360, display: 'grid', gap: 12, padding: '12px 0' }}>
      {TONES.filter((t) => t.tone !== 'success' && t.tone !== 'danger').map((t) => (
        <Banner key={String(t.tone)} {...t} />
      ))}
    </div>
  ),
};

/** `sticky`: scroll the frame; the banner stays at the top. */
export const Sticky: Story = {
  render: () => (
    <div style={{ height: 320, overflow: 'auto' }}>
      <Banner tone="info" title="Staging" sticky>
        Orders placed here are test data and never reach suppliers.
      </Banner>
      <div style={{ padding: 16, display: 'grid', gap: 12 }}>
        {Array.from({ length: 12 }, (_, i) => (
          <Text key={i}>Row {i + 1}: a line of the page under the banner.</Text>
        ))}
      </div>
    </div>
  ),
};
