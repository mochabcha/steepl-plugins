import { describe, it, expect } from '@jest/globals';
import { render } from '@/test-utils'
import { AvatarList } from '../AvatarList'

describe('AvatarList', () => {
  const mockMembers = [
    { id: '1', name: 'User 1' },
    { id: '2', name: 'User 2' },
  ];

  it('renders', () => {
    const { container } = render(<AvatarList members={mockMembers as any} />)
    expect(container).toBeInTheDocument()
  })

  it('renders with avatars', () => {
    const { container } = render(<AvatarList members={mockMembers as any} size="md" />)
    expect(container).toBeInTheDocument()
  })

  it('renders with max display', () => {
    const { container } = render(<AvatarList members={mockMembers as any} max={1} />)
    expect(container).toBeInTheDocument()
  })
})
