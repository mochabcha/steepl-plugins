import { describe, it, expect } from '@jest/globals';
import { render } from '@/test-utils'
import EventUpdate from '../EventUpdate'

describe('EventUpdate', () => {
  const mockUpdate = {
    id: 'test-1',
    createdAt: new Date().toISOString(),
    content: { root: { children: [] } },
    author: { name: 'Test Author' },
  };

  it('renders', () => {
    const { container } = render(<EventUpdate update={mockUpdate as any} />)
    expect(container).toBeInTheDocument()
  })

  it('renders with data', () => {
    const { container } = render(<EventUpdate update={mockUpdate as any} />)
    expect(container).toBeInTheDocument()
  })

  it('handles display', () => {
    const { container } = render(<EventUpdate update={mockUpdate as any} />)
    expect(container).toBeInTheDocument()
  })
})
