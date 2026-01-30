import { describe, it, expect } from '@jest/globals';
import { render } from '@/test-utils';
import { UpdatesFeed } from '../UpdatesFeed';

describe('UpdatesFeed', () => {
  it('renders without crashing', () => {
    const { container } = render(<UpdatesFeed queryOptions={{ where: {}, orderBy: 'createdAt', order: 'desc', limit: 10 }} />);
    expect(container).toBeInTheDocument();
  });
});
