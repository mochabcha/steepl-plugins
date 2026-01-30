import { describe, it, expect } from '@jest/globals';
import { render } from '@/test-utils';
import SignInForm from '../SignInForm';

describe('SignInForm', () => {
  it('renders without crashing', () => {
    const { container } = render(<SignInForm />);
    expect(container).toBeInTheDocument();
  });
});
