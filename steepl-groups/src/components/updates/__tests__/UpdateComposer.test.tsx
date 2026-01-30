import { describe, it, expect } from '@jest/globals';
import { render } from '@/test-utils';
import { UpdateComposer } from '../UpdateComposer';

describe('UpdateComposer', () => {
  it('renders without crashing', () => {
    const { container } = render(<UpdateComposer context={{ profileId: '123' }} />);
    expect(container).toBeInTheDocument();
  });

  it('accepts ministry context', () => {
    const { container } = render(<UpdateComposer context={{ profileId: '123', ministryId: '456' }} />);
    expect(container).toBeInTheDocument();
  });

  it('accepts event context', () => {
    const { container } = render(<UpdateComposer context={{ profileId: '123', eventId: '789' }} />);
    expect(container).toBeInTheDocument();
  });
});
