import { describe, it, expect } from '@jest/globals';
import { render, screen } from '@/test-utils';
import { SimpleBibleLink } from '../SimpleBibleLink';

describe('SimpleBibleLink', () => {
  it('renders without crashing', () => {
    render(<SimpleBibleLink reference="John 3:16">John 3:16</SimpleBibleLink>);
    expect(screen.getByText('John 3:16')).toBeInTheDocument();
  });

  it('displays children text', () => {
    render(<SimpleBibleLink reference="Romans 8:28">Click here</SimpleBibleLink>);
    expect(screen.getByText('Click here')).toBeInTheDocument();
  });

  it('renders with reference prop', () => {
    const { container } = render(
      <SimpleBibleLink reference="Genesis 1:1">Genesis 1:1</SimpleBibleLink>
    );
    expect(container.firstChild).toBeInTheDocument();
  });
});
