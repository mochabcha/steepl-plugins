import { render, screen } from '@/test-utils'
import { EventCard } from '../EventCard'

const mockProps = {
  event: {
    id: '1',
    slug: 'test-event',
    title: 'Test Event',
    description: 'Test event description',
    start: new Date().toISOString(),
    heroMedia: null,
  },
}

describe('EventCard', () => {
  it('renders without crashing', () => {
    const { container } = render(<EventCard {...mockProps} />)
    expect(container).toBeInTheDocument()
  })

  it('renders event title', () => {
    render(<EventCard {...mockProps} />)
    expect(screen.getByText('Test Event')).toBeInTheDocument()
  })

  it('renders event description', () => {
    render(<EventCard {...mockProps} />)
    expect(screen.getByText('Test event description')).toBeInTheDocument()
  })
})
