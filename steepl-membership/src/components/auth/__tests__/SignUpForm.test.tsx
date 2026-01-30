import { describe, it, expect } from '@jest/globals';
import { render } from '@/test-utils';
import SignUpForm from '../SignUpForm';

describe('SignUpForm', () => {
  it('renders without crashing', () => {
    const { container } = render(<SignUpForm />);
    expect(container).toBeInTheDocument();
  });
});
