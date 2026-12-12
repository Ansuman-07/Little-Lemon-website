import React from 'react';
import BookingForm from '../components/BookingForm';
import { fetchAPI } from '../utils/bookingAPI';

/**
 * Initializes available reservation time slots for today's date.
 *
 * @returns {string[]} Initial array of available time strings
 */
export function initializeTimes() {
  return fetchAPI(new Date());
}

/**
 * Reducer function that updates availableTimes when a new date is selected.
 *
 * @param {string[]} state - Current available time slots
 * @param {{ type: string, payload?: string }} action - Dispatched reducer action
 * @returns {string[]} Updated array of available time strings
 */
export function updateTimes(state, action) {
  switch (action.type) {
    case 'UPDATE_TIMES': {
      if (!action.payload) return state;
      const parsedDate = new Date(`${action.payload}T00:00:00`);
      if (isNaN(parsedDate.getTime())) return state;
      return fetchAPI(parsedDate);
    }
    default:
      return state;
  }
}

/**
 * Reservation page hosting the BookingForm and reservation instructions.
 *
 * @param {Object} props
 * @param {string[]} props.availableTimes - Available time slots from App state
 * @param {function} props.dispatch - Reducer dispatch function
 * @param {function} props.submitForm - Form submission handler
 */
function BookingPage({ availableTimes, dispatch, submitForm }) {
  return (
    <section className="booking-section" aria-labelledby="booking-heading">
      <div className="container booking-container">
        <div className="booking-header">
          <h1 id="booking-heading" className="booking-title">
            Reserve a Table
          </h1>
          <p className="booking-subtitle">
            Join us at Little Lemon Chicago for an unforgettable Mediterranean dining experience.
          </p>
        </div>

        <div className="booking-card">
          <BookingForm
            availableTimes={availableTimes}
            dispatch={dispatch}
            submitForm={submitForm}
          />
        </div>
      </div>
    </section>
  );
}

export default BookingPage;
