import React, { useState, useEffect } from 'react';

const OCCASIONS = ['Birthday', 'Anniversary', 'Engagement', 'Casual Dining'];

/**
 * Returns today's local date formatted as YYYY-MM-DD for HTML5 date input min attribute.
 * @returns {string}
 */
export function getTodayISO() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Validates all reservation form fields and returns an errors object.
 *
 * @param {Object} values - Current form state
 * @param {string} todayISO - Today's date in YYYY-MM-DD format
 * @returns {Object} Map of field names to error messages
 */
export function validateBookingForm(values, todayISO) {
  const errors = {};

  if (!values.name || values.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email || !emailPattern.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.date) {
    errors.date = 'Please select a reservation date.';
  } else if (values.date < todayISO) {
    errors.date = 'Please select today or a future date.';
  }

  if (!values.time) {
    errors.time = 'Please select an available time slot.';
  }

  const guestsNum = Number(values.guests);
  if (!values.guests || isNaN(guestsNum) || guestsNum < 1 || guestsNum > 10) {
    errors.guests = 'Number of guests must be between 1 and 10.';
  }

  if (!values.occasion) {
    errors.occasion = 'Please select an occasion.';
  }

  return errors;
}

/**
 * BookingForm component for Little Lemon table reservations.
 * Supports HTML5 validation, real-time JS validation, and full ARIA accessibility.
 *
 * @param {Object} props
 * @param {string[]} props.availableTimes - Available time slots for the selected date
 * @param {function} props.dispatch - Reducer dispatch function to update availableTimes
 * @param {function} props.submitForm - Callback invoked with form data on valid submission
 */
function BookingForm({ availableTimes = [], dispatch, submitForm }) {
  const todayISO = getTodayISO();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    date: todayISO,
    time: availableTimes[0] || '',
    guests: 2,
    occasion: 'Birthday',
  });

  const [touched, setTouched] = useState({});

  // Keep selected time synchronized when availableTimes updates for a new date
  useEffect(() => {
    if (availableTimes.length > 0 && !availableTimes.includes(formData.time)) {
      setFormData((prev) => ({ ...prev, time: availableTimes[0] }));
    } else if (availableTimes.length === 0 && formData.time !== '') {
      setFormData((prev) => ({ ...prev, time: '' }));
    }
  }, [availableTimes, formData.time]);

  const errors = validateBookingForm(formData, todayISO);
  const isFormValid = Object.keys(errors).length === 0;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (name === 'date' && dispatch) {
      dispatch({ type: 'UPDATE_TIMES', payload: value });
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({
      name: true,
      email: true,
      date: true,
      time: true,
      guests: true,
      occasion: true,
    });

    if (isFormValid && submitForm) {
      submitForm({
        ...formData,
        guests: Number(formData.guests),
      });
    }
  };

  return (
    <form className="booking-form" onSubmit={handleSubmit} noValidate aria-label="Table Reservation Form">
      <div className="form-group">
        <label htmlFor="res-name">Full Name</label>
        <input
          id="res-name"
          name="name"
          type="text"
          required
          minLength={2}
          placeholder="e.g., Maria Rossi"
          value={formData.name}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={Boolean(touched.name && errors.name)}
          aria-describedby={touched.name && errors.name ? 'res-name-error' : undefined}
        />
        {touched.name && errors.name && (
          <p id="res-name-error" className="form-error" role="alert">
            {errors.name}
          </p>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="res-email">Email Address</label>
        <input
          id="res-email"
          name="email"
          type="email"
          required
          placeholder="e.g., maria@example.com"
          value={formData.email}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={Boolean(touched.email && errors.email)}
          aria-describedby={touched.email && errors.email ? 'res-email-error' : undefined}
        />
        {touched.email && errors.email && (
          <p id="res-email-error" className="form-error" role="alert">
            {errors.email}
          </p>
        )}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="res-date">Choose date</label>
          <input
            id="res-date"
            name="date"
            type="date"
            required
            min={todayISO}
            value={formData.date}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(touched.date && errors.date)}
            aria-describedby={touched.date && errors.date ? 'res-date-error' : undefined}
          />
          {touched.date && errors.date && (
            <p id="res-date-error" className="form-error" role="alert">
              {errors.date}
            </p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="res-time">Choose time</label>
          <select
            id="res-time"
            name="time"
            required
            value={formData.time}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(touched.time && errors.time)}
            aria-describedby={touched.time && errors.time ? 'res-time-error' : undefined}
          >
            {availableTimes.length === 0 ? (
              <option value="">No times available</option>
            ) : (
              availableTimes.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))
            )}
          </select>
          {touched.time && errors.time && (
            <p id="res-time-error" className="form-error" role="alert">
              {errors.time}
            </p>
          )}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="guests">Number of guests</label>
          <input
            id="guests"
            name="guests"
            type="number"
            min="1"
            max="10"
            required
            value={formData.guests}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(touched.guests && errors.guests)}
            aria-describedby={touched.guests && errors.guests ? 'guests-error' : undefined}
          />
          {touched.guests && errors.guests && (
            <p id="guests-error" className="form-error" role="alert">
              {errors.guests}
            </p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="occasion">Occasion</label>
          <select
            id="occasion"
            name="occasion"
            required
            value={formData.occasion}
            onChange={handleChange}
            onBlur={handleBlur}
          >
            {OCCASIONS.map((occ) => (
              <option key={occ} value={occ}>
                {occ}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button
        type="submit"
        className="btn btn-primary btn-submit"
        aria-label="On Click"
        disabled={!isFormValid}
      >
        Make Your Reservation
      </button>
    </form>
  );
}

export default BookingForm;
