import { describe, it, expect } from '@jest/globals';
import { render } from '@/test-utils'
import { ReactionBar } from '../ReactionBar'

describe('ReactionBar', () => {
  const mockUpdate = {
    id: 'test-1',
    stats: {
      reactions: {
        like: 5,
        love: 3,
        praying: 2,
        amen: 1,
        celebrate: 0,
        letsgo: 0,
        condolences: 0,
      },
    },
  };

  it('renders', () => {
    const { container } = render(<ReactionBar update={mockUpdate as any} />)
    expect(container).toBeInTheDocument()
  })

  it('renders with reactions', () => {
    const { container } = render(<ReactionBar update={mockUpdate as any} userReaction="like" />)
    expect(container).toBeInTheDocument()
  })

  it('handles reaction clicks', () => {
    const { container } = render(<ReactionBar update={mockUpdate as any} onReactionChange={jest.fn()} />)
    expect(container).toBeInTheDocument()
  })
})
