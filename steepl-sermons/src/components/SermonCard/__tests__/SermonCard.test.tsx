import { render, screen } from '@/test-utils'
import { SermonCard } from '../SermonCard'

const mockProps = {
  sermon: {
    id: '1',
    title: 'Test Sermon',
    slug: 'test-sermon',
    summary: { root: { children: [] } },
    date: new Date().toISOString(),
    series: 'Test Series',
    heroMedia: null,
  },
}

describe('SermonCard', () => {
  it('renders without crashing', () => {
    const { container } = render(<SermonCard {...mockProps} />)
    expect(container).toBeInTheDocument()
  })

  it('renders sermon title', () => {
    render(<SermonCard {...mockProps} />)
    expect(screen.getByText('Test Sermon')).toBeInTheDocument()
  })

  it('renders sermon date', () => {
    render(<SermonCard {...mockProps} />)
    expect(screen.getByText(/\d{1,2}\/\d{1,2}\/\d{4}/)).toBeInTheDocument()
  })
})
