import { describe, it, expect } from '@jest/globals';
import { render } from '@/test-utils'
import { MemberBadge } from '../MemberBadge'

describe('MemberBadge', () => {
  it('renders', () => {
    const { container } = render(<MemberBadge name="Pastor John" />)
    expect(container).toBeInTheDocument()
  })

  it('renders with title', () => {
    const { container } = render(<MemberBadge name="Pastor John" title="Lead Pastor" />)
    expect(container).toBeInTheDocument()
  })

  it('renders with avatar', () => {
    const { container } = render(<MemberBadge name="Pastor John" title="Lead Pastor" avatar={{ url: '/avatar.jpg', alt: 'John' }} />)
    expect(container).toBeInTheDocument()
  })
});
