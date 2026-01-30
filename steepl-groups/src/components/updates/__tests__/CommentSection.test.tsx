import { describe, it, expect } from '@jest/globals';
import { render } from '@/test-utils';
import { CommentSection } from '../CommentSection';

describe('CommentSection', () => {
  it('renders without crashing', () => {
    const { container } = render(<CommentSection updateId="123" />);
    expect(container).toBeInTheDocument();
  });
});
