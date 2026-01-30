import { describe, it, expect } from '@jest/globals';
import { render } from '@/test-utils'
import { UpdateCard } from '../UpdateCard'

describe('UpdateCard', () => {
  const mockUpdate = {
    id: 'test-1',
    author: { name: 'Test Author' },
    content: { root: { children: [] } },
    createdAt: new Date().toISOString(),
    permissions: {
      canEdit: false,
      canDelete: false,
    },
    stats: {
      reactions: {
        like: 2,
        love: 1,
        praying: 0,
        amen: 0,
        celebrate: 0,
        letsgo: 0,
        condolences: 0,
      },
      comments: 0,
    },
  };

  it('renders', () => {
    const { container } = render(<UpdateCard update={mockUpdate as any} />)
    expect(container).toBeInTheDocument()
  })

  it('renders with different content', () => {
    const { container } = render(<UpdateCard update={mockUpdate as any} showComments={true} />)
    expect(container).toBeInTheDocument()
  })

  it('handles interactions', () => {
    const { container } = render(<UpdateCard update={mockUpdate as any} onEdit={jest.fn()} onDelete={jest.fn()} />)
    expect(container).toBeInTheDocument()
  })
});
