import { describe, it, expect } from '@jest/globals';
import { render } from '@/test-utils'
import { AutoBibleLinks } from '../AutoBibleLinks'

describe('AutoBibleLinks', () => {
  it('renders', () => {
    const { container } = render(<AutoBibleLinks text="Test text" />)
    expect(container).toBeInTheDocument()
  })

  it('renders with bible references', () => {
    const { container } = render(<AutoBibleLinks text="John 3:16" />)
    expect(container).toBeInTheDocument()
  })

  it('renders with custom className', () => {
    const { container } = render(<AutoBibleLinks text="Test" className="custom" />)
    expect(container).toBeInTheDocument()
  })
});
