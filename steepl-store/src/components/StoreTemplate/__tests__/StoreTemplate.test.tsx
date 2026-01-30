import { describe, it, expect } from '@jest/globals';
import { render, screen } from '@/test-utils';
import { StoreTemplate } from '../StoreTemplate';

describe('StoreTemplate', () => {
  const mockContent = <div data-testid="content">Products</div>;

  it('renders without crashing', () => {
    render(<StoreTemplate>{mockContent}</StoreTemplate>);
    expect(screen.getByTestId('content')).toBeInTheDocument();
  });

  it('renders children', () => {
    render(<StoreTemplate>{mockContent}</StoreTemplate>);
    expect(screen.getByTestId('content')).toBeInTheDocument();
  });

  it('renders filters when provided', () => {
    const filters = <div data-testid="filters">Filters</div>;
    render(<StoreTemplate filters={filters}>{mockContent}</StoreTemplate>);
    expect(screen.getByTestId('filters')).toBeInTheDocument();
  });
});
