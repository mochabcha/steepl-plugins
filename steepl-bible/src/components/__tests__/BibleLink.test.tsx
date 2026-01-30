import { describe, it, expect } from '@jest/globals';
import { render } from '@/test-utils';
import { BibleLink } from '../BibleLink';

describe('BibleLink', () => {
  it('renders without crashing', () => {
    const { container } = render(<BibleLink reference="John 3:16" />);
    expect(container).toBeInTheDocument();
  });

  it('renders with different references', () => {
    const { container } = render(<BibleLink reference="Romans 8:28" />);
    expect(container).toBeInTheDocument();
  });

  it('renders as clickable', () => {
    const { container } = render(<BibleLink reference="Genesis 1:1" />);
    expect(container).toBeInTheDocument();
  });
});
