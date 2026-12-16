import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Banner } from './Banner';

describe('Banner', () => {
  it('is a polite status with its title and message', () => {
    render(<Banner title="Staging">Orders here are test data.</Banner>);
    const banner = screen.getByRole('status');
    expect(banner).toHaveTextContent('Staging');
    expect(banner).toHaveTextContent('Orders here are test data.');
  });

  it('interrupts screen readers only when it is danger', () => {
    const { rerender } = render(<Banner tone="danger" title="Sync stopped" />);
    expect(screen.getByRole('alert')).toHaveTextContent('Sync stopped');
    rerender(<Banner tone="accent" title="Booking open" />);
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('draws the action as a link with href, else a button', async () => {
    const onClick = vi.fn();
    const { rerender } = render(<Banner title="Maintenance" action={{ label: 'Details', href: '/status' }} />);
    expect(screen.getByRole('link', { name: 'Details' })).toHaveAttribute('href', '/status');

    rerender(<Banner title="Sync stopped" action={{ label: 'Retry now', onClick }} />);
    await userEvent.click(screen.getByRole('button', { name: 'Retry now' }));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('closes with its named button, only when it can', async () => {
    const onDismiss = vi.fn();
    const { rerender } = render(<Banner title="Booking open" />);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();

    rerender(<Banner title="Booking open" onDismiss={onDismiss} dismissLabel="Hide the announcement" />);
    await userEvent.click(screen.getByRole('button', { name: 'Hide the announcement' }));
    expect(onDismiss).toHaveBeenCalledOnce();
  });

  it('passes the native attributes and the ref through', () => {
    let node: HTMLDivElement | null = null;
    render(<Banner title="Staging" id="env" data-env="staging" className="mine" ref={(n) => { node = n; }} />);
    const banner = screen.getByRole('status');
    expect(node).toBe(banner);
    expect(banner).toHaveAttribute('id', 'env');
    expect(banner).toHaveAttribute('data-env', 'staging');
    expect(banner).toHaveClass('mine');
  });
});
