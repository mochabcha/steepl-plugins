import { describe, it, expect } from '@jest/globals';
import { render } from '@/test-utils';
import { FilesBrowser } from '../FilesBrowser';

describe('FilesBrowser', () => {
  it('renders without crashing', () => {
    const { container } = render(<FilesBrowser />);
    expect(container).toBeInTheDocument();
  });
});
