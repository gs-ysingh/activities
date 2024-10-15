import { render, screen, fireEvent } from '@testing-library/react';
import SearchInput from './SearchInput';

test('renders the search input field', () => {
  render(<SearchInput value="" onChange={() => {}} />);

  const inputElement = screen.getByPlaceholderText('Search activities...');
  expect(inputElement).toBeInTheDocument();
});

test('renders the search input field with initial value', () => {
  render(<SearchInput value="test" onChange={() => {}} />);

  const inputElement = screen.getByDisplayValue('test');
  expect(inputElement).toBeInTheDocument();
});

test('calls onChange handler when typing in the input field', () => {
    const handleChange = jest.fn();
    render(<SearchInput value="" onChange={handleChange} />);
  
    const inputElement = screen.getByPlaceholderText('Search activities...');

    fireEvent.change(inputElement, { target: { value: 'new search' } });

    expect(handleChange).toHaveBeenCalledTimes(1);
    expect(handleChange).toHaveBeenCalledWith(expect.anything()); // onChange should be called with the event
  });