import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Divider } from './Divider';

describe('Divider', () => {
  it('is a horizontal separator by default (an hr)', () => {
    render(<Divider />);
    const line = screen.getByRole('separator');
    expect(line.tagName).toBe('HR');
    expect(line).not.toHaveAttribute('aria-orientation');
  });

  it('says it is vertical when it is', () => {
    render(<Divider orientation="vertical" />);
    expect(screen.getByRole('separator')).toHaveAttribute('aria-orientation', 'vertical');
  });

  it('is hidden from screen readers when decorative', () => {
    const { container } = render(
      <>
        <Divider decorative />
        <Divider orientation="vertical" decorative />
      </>,
    );
    expect(screen.queryByRole('separator')).not.toBeInTheDocument();
    expect(container.querySelectorAll('[aria-hidden="true"]')).toHaveLength(2);
  });

  it('reads a label as text, with the lines hidden', () => {
    const { container } = render(<Divider label="or" />);
    expect(screen.getByText('or')).toBeVisible();
    expect(screen.queryByRole('separator')).not.toBeInTheDocument();
    expect(container.querySelectorAll('[aria-hidden="true"]')).toHaveLength(2);
  });

  it('ignores a label when vertical, and passes the ref and attributes through', () => {
    let node: HTMLElement | null = null;
    render(<Divider orientation="vertical" label="or" id="split" className="mine" ref={(n) => { node = n; }} />);
    const line = screen.getByRole('separator');
    expect(line).toBe(node);
    expect(line).toHaveAttribute('id', 'split');
    expect(line).toHaveClass('mine');
    expect(screen.queryByText('or')).not.toBeInTheDocument();
  });
});
