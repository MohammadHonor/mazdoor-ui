import { render, screen } from '@testing-library/react';

import CustomeButton from '@/components/common/customeButton/CustomeButton';

describe('CustomeButton', () => {
  // Test 1: Does it show up on the screen?
  it('renders the button with the given label', () => {
    render(<CustomeButton label={`Workers`} onClick={jest.fn()} />);

    const button = screen.getByRole('button', { name: /Workers/ });
    expect(button).toBeInTheDocument();
  });

  it('renders the worker icon when label is Workers', () => {
    render(<CustomeButton label="Workers" onClick={jest.fn()} />);

    const button = screen.getByRole('button', { name: /Workers/ });
    expect(button.querySelector('[data-testid="Workers"]')).toBeInTheDocument();
  });

  // // Test 2: Does it show the default icon?
  // it('renders the default icon when label is not Workers', () => {
  //   render(<CustomeButton label="Click me" onClick={jest.fn()} />);

  //   const button = screen.getByRole('button', { name: /click me/i });
  //   expect(button.querySelector('[data-testid="not_worker"]')).toBeInTheDocument();
  //   expect(button.querySelector('[data-testid="worker"]')).not.toBeInTheDocument();
  // });

  // // Test 3: Does it show the worker icon for "Workers"?
  // it('renders the worker icon when label is Workers', () => {
  //   render(<CustomeButton label="Workers" onClick={jest.fn()} />);

  //   const button = screen.getByRole('button', { name: /workers/i });
  //   expect(button.querySelector('[data-testid="worker"]')).toBeInTheDocument();
  // });

  // // Test 4: Does clicking pass the label to onClick?
  // it('calls onClick with the label when clicked', () => {
  //   const mockOnClick = jest.fn();
  //   render(<CustomeButton label="Workers" onClick={mockOnClick} />);

  //   const button = screen.getByRole('button', { name: /workers/i });
  //   fireEvent.click(button);

  //   expect(mockOnClick).toHaveBeenCalledTimes(1);
  //   expect(mockOnClick).toHaveBeenCalledWith('Workers');
  // });

  // // Test 5: Does isActive disable the button?
  // it('disables the button when isActive is true', () => {
  //   render(<CustomeButton label="Workers" isActive={true} onClick={jest.fn()} />);

  //   const button = screen.getByRole('button', { name: /workers/i });
  //   expect(button).toBeDisabled();
  // });
});
