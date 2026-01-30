import { describe, it, expect } from '@jest/globals';
import { render, screen } from '@/test-utils';
import { BlogPostTemplate } from '../BlogPostTemplate';

describe('BlogPostTemplate', () => {
  const defaultProps = {
    title: 'Test Post',
    author: 'Test Author',
    publishedDate: '2025-01-15',
    children: <div data-testid="content">Post content</div>,
  };

  it('renders without crashing', () => {
    const { container } = render(<BlogPostTemplate {...defaultProps} />);
    expect(container).toBeInTheDocument();
  });

  it('renders with tags', () => {
    const { container } = render(<BlogPostTemplate {...defaultProps} tags={['Test Tag']} />);
    expect(container).toBeInTheDocument();
  });

  it('renders with sidebar', () => {
    const sidebar = <div data-testid="sidebar">Sidebar</div>;
    const { container } = render(<BlogPostTemplate {...defaultProps} sidebar={sidebar} />);
    expect(container).toBeInTheDocument();
  });
});
