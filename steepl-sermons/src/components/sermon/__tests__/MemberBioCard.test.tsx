import { describe, it, expect } from '@jest/globals';
import { render } from '@/test-utils'
import { MemberBioCard } from '../MemberBioCard'

describe('MemberBioCard', () => {
  it('renders', () => {
    const { container } = render(<MemberBioCard name="Pastor John" />)
    expect(container).toBeInTheDocument()
  })

  it('renders with bio', () => {
    const { container } = render(<MemberBioCard name="Pastor John" title="Lead Pastor" bio="A passionate minister" />)
    expect(container).toBeInTheDocument()
  })

  it('renders with image', () => {
    const { container } = render(<MemberBioCard name="Pastor John" title="Lead Pastor" avatar={{ url: '/avatar.jpg', alt: 'John' }} />)
    expect(container).toBeInTheDocument()
  })
});
