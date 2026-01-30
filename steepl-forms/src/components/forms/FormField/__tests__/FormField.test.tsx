import { describe, it, expect } from '@jest/globals';
import { render } from '@/test-utils'
import FormField from '../FormField'
import { useForm } from 'react-hook-form';

describe('FormField', () => {
  it('renders with valid control', () => {
    // Create a simple wrapper component with useForm
    const TestWrapper = () => {
      const { control } = useForm();
      return <FormField control={control} name="test" label="Test Field" />;
    };
    
    const { container } = render(<TestWrapper />);
    expect(container).toBeInTheDocument();
  });

  it('renders with different field types', () => {
    const TestWrapper = () => {
      const { control } = useForm();
      return <FormField control={control} name="email" label="Email" type="email" />;
    };
    
    const { container } = render(<TestWrapper />);
    expect(container).toBeInTheDocument();
  });

  it('renders textarea variant', () => {
    const TestWrapper = () => {
      const { control } = useForm();
      return <FormField control={control} name="message" label="Message" textarea={true} />;
    };
    
    const { container } = render(<TestWrapper />);
    expect(container).toBeInTheDocument();
  });
});
