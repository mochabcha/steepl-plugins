import { render, screen } from '@/test-utils'
import { BlogPostCard } from '../BlogPostCard'

const mockProps = {
  post: {
    id: '1',
    slug: 'test-post',
    title: 'Test Blog Post',
    excerpt: 'This is a test excerpt',
    publishedAt: new Date().toISOString(),
    heroImage: null,
  },
}

describe('BlogPostCard', () => {
  it('renders without crashing', () => {
    const { container } = render(<BlogPostCard {...mockProps} />)
    expect(container).toBeInTheDocument()
  })

  it('renders blog post title', () => {
    render(<BlogPostCard {...mockProps} />)
    expect(screen.getByText('Test Blog Post')).toBeInTheDocument()
  })

  it('renders blog post excerpt', () => {
    render(<BlogPostCard {...mockProps} />)
    expect(screen.getByText('This is a test excerpt')).toBeInTheDocument()
  })
})
