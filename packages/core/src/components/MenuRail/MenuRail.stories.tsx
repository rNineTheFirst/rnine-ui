import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { MenuRail, type MenuRailItem } from './MenuRail';

const ITEMS: MenuRailItem[] = [
  { key: 'overview', label: 'Overview' },
  { key: 'materials', label: 'Materials' },
  { key: 'orders', label: 'Purchase orders' },
  { key: 'suppliers', label: 'Suppliers' },
  { key: 'reports', label: 'Reports' },
];

const meta = {
  title: 'Components/MenuRail',
  component: MenuRail,
  parameters: {
    docs: {
      description: {
        component:
          'A vertical menu of numbered entries, an alternative to a navbar: pick one and its panel opens. Each library draws it its own way: NineOS in wide display type with a glass entry and a bar (its Menu mode), NineSync in plain sentence case with the pale mark gliding to the current entry. For an app sidebar with groups, icons and counts, use `AppShell` + `SideNav`. **Accent element:** the current entry\'s bar and number (NineSync: the pale mark).',
      },
    },
  },
  args: { items: ITEMS, activeKey: 'materials', onSelect: () => {} },
  decorators: [(Story) => <div style={{ maxWidth: 320 }}><Story /></div>],
} satisfies Meta<typeof MenuRail>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Pick an entry: the current one moves. */
export const Interactive: Story = {
  render: function InteractiveStory(args) {
    const [active, setActive] = useState<string | null>('materials');
    return <MenuRail {...args} activeKey={active} onSelect={setActive} />;
  },
};

export const NothingOpen: Story = { args: { activeKey: null } };
