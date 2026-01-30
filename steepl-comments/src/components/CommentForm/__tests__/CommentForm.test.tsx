import { describe, it, expect, jest } from '@jest/globals';
import { render } from '@/test-utils';
import { CommentForm } from '../CommentForm';

describe('CommentForm', () => {
  it('renders without crashing', () => {
    const { container } = render(<CommentForm onSubmit={jest.fn()} />);
    expect(container).toBeInTheDocument();
  });
});
