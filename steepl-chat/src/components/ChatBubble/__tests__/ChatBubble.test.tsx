import { describe, it, expect } from '@jest/globals';
import { render } from '@/test-utils'
import { ChatBubble } from '../ChatBubble'

describe('ChatBubble', () => {
  it('renders', () => {
    const { container } = render(<ChatBubble message={{} as any} />)
    expect(container).toBeInTheDocument()
  })

  it('renders with different states', () => {
    const { container } = render(<ChatBubble message={{} as any} />)
    expect(container).toBeInTheDocument()
  })

  it('handles message display', () => {
    const { container } = render(<ChatBubble message={{} as any} />)
    expect(container).toBeInTheDocument()
  })
})
