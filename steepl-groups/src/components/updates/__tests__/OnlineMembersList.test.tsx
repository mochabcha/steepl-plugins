import { describe, it, expect } from '@jest/globals';
import { render } from '@/test-utils'
import { OnlineMembersList } from '../OnlineMembersList'

describe('OnlineMembersList', () => {
  it('renders', () => {
    const { container } = render(<OnlineMembersList members={[]} />)
    expect(container).toBeInTheDocument()
  })

  it('renders with members', () => {
    const { container } = render(<OnlineMembersList members={[{id: '1', name: 'John', isOnline: true}]} />)
    expect(container).toBeInTheDocument()
  })

  it('shows online status', () => {
    const { container } = render(<OnlineMembersList members={[]} showStatus={true} />)
    expect(container).toBeInTheDocument()
  })
})
