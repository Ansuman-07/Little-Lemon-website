import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import BookingForm, { getTodayISO } from './BookingForm';

describe('BookingForm Component', () => {
  const mockTimes = ['17:00', '18:30', '19:30', '20:30'];
  const mockDispatch = jest.fn();
  const mockSubmitForm = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders static labels and form fields', () => {
    render(
      <BookingForm
        availableTimes={mockTimes}
        dispatch={mockDispatch}
        submitForm={mockSubmitForm}
      />
    );

    expect(screen.getByLabelText(/Full Name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Email Address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Choose date/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Choose time/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Number of guests/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Occasion/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /On Click/i })).toBeInTheDocument();
  });

  test('applies required HTML5 validation attributes', () => {
    render(
      <BookingForm
        availableTimes={mockTimes}
        dispatch={mockDispatch}
        submitForm={mockSubmitForm}
      />
    );

    const nameInput = screen.getByLabelText(/Full Name/i);
    const emailInput = screen.getByLabelText(/Email Address/i);
    const dateInput = screen.getByLabelText(/Choose date/i);
    const timeSelect = screen.getByLabelText(/Choose time/i);
    const guestsInput = screen.getByLabelText(/Number of guests/i);

    expect(nameInput).toBeRequired();
    expect(nameInput).toHaveAttribute('minLength', '2');

    expect(emailInput).toBeRequired();
    expect(emailInput).toHaveAttribute('type', 'email');

    expect(dateInput).toBeRequired();
    expect(dateInput).toHaveAttribute('type', 'date');
    expect(dateInput).toHaveAttribute('min', getTodayISO());

    expect(timeSelect).toBeRequired();

    expect(guestsInput).toBeRequired();
    expect(guestsInput).toHaveAttribute('min', '1');
    expect(guestsInput).toHaveAttribute('max', '10');
  });

  test('disables submit button and shows error for invalid guest count', () => {
    render(
      <BookingForm
        availableTimes={mockTimes}
        dispatch={mockDispatch}
        submitForm={mockSubmitForm}
      />
    );

    const nameInput = screen.getByLabelText(/Full Name/i);
    const emailInput = screen.getByLabelText(/Email Address/i);
    const guestsInput = screen.getByLabelText(/Number of guests/i);
    const submitButton = screen.getByRole('button', { name: /On Click/i });

    fireEvent.change(nameInput, { target: { value: 'Maria Rossi' } });
    fireEvent.change(emailInput, { target: { value: 'maria@example.com' } });
    fireEvent.change(guestsInput, { target: { value: '12' } });
    fireEvent.blur(guestsInput);

    expect(screen.getByRole('alert')).toHaveTextContent(
      /Number of guests must be between 1 and 10/i
    );
    expect(submitButton).toBeDisabled();
  });

  test('shows error message when a past date is entered', () => {
    render(
      <BookingForm
        availableTimes={mockTimes}
        dispatch={mockDispatch}
        submitForm={mockSubmitForm}
      />
    );

    const dateInput = screen.getByLabelText(/Choose date/i);
    fireEvent.change(dateInput, { target: { value: '2020-01-01' } });
    fireEvent.blur(dateInput);

    expect(screen.getByRole('alert')).toHaveTextContent(
      /Please select today or a future date/i
    );
    expect(mockDispatch).toHaveBeenCalledWith({
      type: 'UPDATE_TIMES',
      payload: '2020-01-01',
    });
  });

  test('submits valid form data and calls submitForm callback', () => {
    render(
      <BookingForm
        availableTimes={mockTimes}
        dispatch={mockDispatch}
        submitForm={mockSubmitForm}
      />
    );

    fireEvent.change(screen.getByLabelText(/Full Name/i), {
      target: { value: 'Maria Rossi' },
    });
    fireEvent.change(screen.getByLabelText(/Email Address/i), {
      target: { value: 'maria@example.com' },
    });
    fireEvent.change(screen.getByLabelText(/Number of guests/i), {
      target: { value: '4' },
    });
    fireEvent.change(screen.getByLabelText(/Occasion/i), {
      target: { value: 'Anniversary' },
    });

    const submitButton = screen.getByRole('button', { name: /On Click/i });
    expect(submitButton).toBeEnabled();

    fireEvent.click(submitButton);

    expect(mockSubmitForm).toHaveBeenCalledTimes(1);
    expect(mockSubmitForm).toHaveBeenCalledWith({
      name: 'Maria Rossi',
      email: 'maria@example.com',
      date: getTodayISO(),
      time: '17:00',
      guests: 4,
      occasion: 'Anniversary',
    });
  });
});
