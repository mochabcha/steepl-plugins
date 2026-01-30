import { describe, it, expect } from '@jest/globals';
import { render } from '@/test-utils';
import { ChatFloatingBubble } from '../ChatFloatingBubble';

describe('ChatFloatingBubble', () => {
  it('renders without crashing', () => {
    const { container } = render(<ChatFloatingBubble />);
    expect(container).toBeInTheDocument();
  });
});
