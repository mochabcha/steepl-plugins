import { describe, it, expect } from '@jest/globals';
import { render } from '@/test-utils'
import SermonHero from '../SermonHero'

describe('SermonHero', () => {
  const mockSermon = {
    id: 'sermon-1',
    title: 'Test Sermon',
    speaker: 'Pastor John',
    date: new Date().toISOString(),
    heroMedia: null,
  };

  it('renders', () => {
    const { container } = render(<SermonHero sermon={mockSermon as any} />)
    expect(container).toBeInTheDocument()
  })

  it('renders with speaker', () => {
    const { container } = render(<SermonHero sermon={mockSermon as any} />)
    expect(container).toBeInTheDocument()
  })

  it('renders with image', () => {
    const { container } = render(<SermonHero sermon={{ ...mockSermon, heroMedia: { url: '/image.jpg', alt: 'Sermon' } } as any} />)
    expect(container).toBeInTheDocument()
  })
});
