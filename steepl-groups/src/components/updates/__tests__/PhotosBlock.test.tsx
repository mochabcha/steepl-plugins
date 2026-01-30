import { describe, it, expect } from '@jest/globals';
import { render } from '@/test-utils';
import { PhotosBlock } from '../PhotosBlock';

describe('PhotosBlock', () => {
  it('renders without crashing', () => {
    const { container } = render(<PhotosBlock context={{ ministryId: '123' }} />);
    expect(container).toBeInTheDocument();
  });
});
