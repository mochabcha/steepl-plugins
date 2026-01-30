import { describe, it, expect } from '@jest/globals';
import { render } from '@/test-utils';
import { MediaUploader } from '../MediaUploader';

describe('MediaUploader', () => {
  it('renders without crashing', () => {
    const { container } = render(<MediaUploader media={[]} onMediaChange={jest.fn()} />);
    expect(container).toBeInTheDocument();
  });
});
